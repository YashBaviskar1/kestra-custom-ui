// WorkBlock.jsx
import React, { useCallback, useEffect, useState } from "react";
import PropTypes from "prop-types";

/**
 * WorkBlock renders a plugin/task schema into a small no-code form.
 */
const classField = "mb-4";
const classLabel = "block font-medium mb-1";
const inputBase = "border rounded p-1 w-full";

// Helper to safely update nested properties in an object path (e.g., 'a.b[0].c')
// This is a more robust way to handle state updates.
const set = (obj, path, value) => {
  const keys = Array.isArray(path) ? path : path.match(/([^[.\]])+/g);
  keys.slice(0, -1).reduce((acc, key, i) => {
    if (!(acc[key] && typeof acc[key] === 'object')) {
      // If the next key is a number, create an array, otherwise an object
      acc[key] = /^\d+$/.test(keys[i + 1]) ? [] : {};
    }
    return acc[key];
  }, obj)[keys[keys.length - 1]] = value;
  return obj;
};


const WorkBlock = ({ data, onChange }) => {
  const { id, type, values = {} } = data || {};
  const [schema, setSchema] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!type) {
      setSchema(null);
      return;
    }
    const controller = new AbortController();
    const fetchSchema = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/v1/plugins/${type}`, { signal: controller.signal });
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
        const plugin = await res.json();
        const schemaFromServer = plugin?.schema ?? plugin;
        setSchema(schemaFromServer ?? null);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Error fetching schema:", err);
          setError(err.message || "Failed to fetch schema");
          setSchema(null);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    fetchSchema();
    return () => controller.abort();
  }, [type]);

  const getTypes = (fieldSchema) => {
    if (!fieldSchema) return [];
    const variants = fieldSchema.anyOf || fieldSchema.oneOf;
    if (Array.isArray(variants)) {
      return Array.from(new Set(variants.map((v) => v?.type).filter(Boolean).flat()));
    }
    const t = fieldSchema.type;
    return Array.isArray(t) ? t : t ? [t] : [];
  };

  const getFieldValue = (fieldSchema, currentVal) => {
    if (currentVal !== undefined) return currentVal;
    if (fieldSchema?.default !== undefined) return fieldSchema.default;
    const types = getTypes(fieldSchema);
    if (types.includes("array")) return [];
    if (types.includes("object")) return {};
    if (types.includes("boolean")) return false;
    return "";
  };

  const updateValue = useCallback((path, value) => {
    // Create a deep copy to avoid direct state mutation
    const newValues = JSON.parse(JSON.stringify(values || {}));
    set(newValues, path, value);
    
    // The prop signature is just `(newValuesObject)` for simplicity and robustness
    if (typeof onChange === "function") {
       onChange(newValues);
    }
  }, [onChange, values]);
  
  // Renders any field based on its schema. This is now the single recursive renderer.
  const renderField = useCallback((fieldKey, fieldSchema, value, path) => {
    if (fieldKey.startsWith("$")) return null;
    
    const required = (schema.required || []).includes(fieldKey);
    const types = getTypes(fieldSchema);
    const currentValue = getFieldValue(fieldSchema, value);
    
    // Wrapper for consistent layout
    const FieldWrapper = ({ children, isCheckbox = false }) => (
      <div key={path} className={classField}>
        {!isCheckbox && (
           <label className={classLabel}>
             {fieldSchema?.title || fieldKey}
             {required && <span className="text-red-500"> *</span>}
           </label>
        )}
        {children}
        {fieldSchema?.description && (
          <p className="text-xs text-gray-500 mt-1">{fieldSchema.description}</p>
        )}
      </div>
    );

    // --- RENDER LOGIC BASED ON TYPE ---

    if (fieldSchema?.enum) {
      return (
        <FieldWrapper>
          <select value={currentValue} onChange={(e) => updateValue(path, e.target.value)} className={inputBase}>
            {(fieldSchema.enum || []).map((opt) => (
              <option key={String(opt)} value={opt}>{opt}</option>
            ))}
          </select>
        </FieldWrapper>
      );
    }
    
    if (types.includes("string")) {
      const isTextArea = fieldSchema?.format === "textarea" || fieldSchema.meta?.multiLine;
      return (
        <FieldWrapper>
          {isTextArea ? (
            <textarea
              value={currentValue}
              placeholder={fieldSchema.title || fieldKey}
              onChange={(e) => updateValue(path, e.target.value)}
              className={inputBase}
              rows={4}
            />
          ) : (
            <input
              type="text"
              value={currentValue}
              placeholder={fieldSchema.title || fieldKey}
              onChange={(e) => updateValue(path, e.target.value)}
              className={inputBase}
            />
          )}
        </FieldWrapper>
      );
    }

    if (types.includes("boolean")) {
      return (
        <FieldWrapper isCheckbox>
          <label className="inline-flex items-center">
            <input
              type="checkbox"
              checked={!!currentValue}
              onChange={(e) => updateValue(path, e.target.checked)}
              className="mr-2"
            />
            <span>{fieldSchema?.title || fieldKey}</span>
          </label>
        </FieldWrapper>
      );
    }

    if (types.includes("number") || types.includes("integer")) {
      return (
        <FieldWrapper>
          <input
            type="number"
            value={currentValue}
            onChange={(e) => updateValue(path, e.target.value === "" ? "" : Number(e.target.value))}
            className={inputBase}
          />
        </FieldWrapper>
      );
    }
    
    if (types.includes("object")) {
       const properties = fieldSchema.properties || {};
       return (
         <div key={path} className="mb-4">
           <div className="font-medium mb-2">{fieldSchema?.title || fieldKey}</div>
           <div className="pl-2 border-l">
            {Object.entries(properties).map(([key, propSchema]) =>
              renderField(key, propSchema, currentValue?.[key], `${path}.${key}`)
            )}
           </div>
         </div>
       );
    }

    if (types.includes("array")) {
      const itemsSchema = fieldSchema.items || {};
      const arr = Array.isArray(currentValue) ? currentValue : [];
      
      const addArrayItem = () => {
        const newArr = [...arr];
        const newItem = getFieldValue(itemsSchema, undefined);
        updateValue(path, [...newArr, newItem]);
      };

      const removeArrayItem = (index) => {
        const newArr = [...arr];
        newArr.splice(index, 1);
        updateValue(path, newArr);
      };

      // Array of objects
      if (itemsSchema?.type === "object" || itemsSchema?.properties) {
        return (
          <div key={path} className="mb-4">
            <div className="flex justify-between items-center">
              <label className={classLabel}>{fieldSchema?.title || fieldKey}{required && <span className="text-red-500"> *</span>}</label>
              <button type="button" onClick={addArrayItem} className="text-sm px-2 py-1 border rounded">+ Add</button>
            </div>
            <div className="space-y-2 mt-2">
              {arr.map((item, idx) => (
                <div key={idx} className="p-2 border rounded relative">
                  {Object.entries(itemsSchema.properties || {}).map(([key, propSchema]) => 
                     renderField(key, propSchema, item?.[key], `${path}[${idx}].${key}`)
                  )}
                  <div className="flex justify-end mt-2">
                    <button type="button" onClick={() => removeArrayItem(idx)} className="text-sm px-2 py-1 border rounded bg-red-50 text-red-700">Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }
      
      // Array of primitives (simplified as textarea)
      return (
        <FieldWrapper>
          <textarea
            value={arr.join("\n")}
            placeholder={`Enter ${fieldKey} (one per line)`}
            onChange={(e) => {
              const lines = e.target.value.split("\n").map((l) => l.trim()).filter(Boolean);
              updateValue(path, lines);
            }}
            className={inputBase}
          />
        </FieldWrapper>
      );
    }
    
    return <p key={path} className="text-gray-500">Unsupported field type for {fieldKey}</p>;
  }, [schema, values, updateValue]);


  if (loading) return <div className="bg-gray-100 border rounded p-4 w-80 text-sm text-gray-500">Loading schema for <strong>{type}</strong>...</div>;
  if (error) return <div className="bg-red-100 border border-red-400 rounded p-4 w-80 text-sm text-red-600">Error loading schema for <strong>{type}</strong>: {error}</div>;
  if (!schema) return <div className="bg-yellow-50 border rounded p-4 w-80 text-sm text-yellow-800">No schema available for <strong>{type}</strong></div>;

  const topLevelProperties = schema.properties?.properties || {};

  return (
    <div className="bg-white border-2 border-gray-300 rounded-lg p-4 shadow-md w-80 text-sm">
      <div className="font-bold mb-2">WorkBlock: {type}</div>
      <p className="mb-2"><span className="font-medium">ID:</span> {id}</p>
      {Object.entries(topLevelProperties).map(([fieldKey, fieldSchema]) =>
        renderField(fieldKey, fieldSchema, values?.[fieldKey], fieldKey)
      )}
    </div>
  );
};

WorkBlock.propTypes = {
  data: PropTypes.shape({
    id: PropTypes.any,
    type: PropTypes.string,
    values: PropTypes.object,
  }).isRequired,
  onChange: PropTypes.func,
};

WorkBlock.defaultProps = {
  onChange: () => {},
};

export default WorkBlock;