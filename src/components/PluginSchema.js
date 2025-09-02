// usePluginSchema.js
import { useEffect, useState } from "react";

export function usePluginSchema(pluginType) {
  const [schema, setSchema] = useState(null);

  useEffect(() => {
    if (!pluginType) return;

    fetch(`http://localhost:8081/api/v1/plugins/${pluginType}`)
      .then((res) => res.json())
      .then((data) => setSchema(data.schema)) 
      .catch((err) => console.error("Error fetching schema", err));
  }, [pluginType]);

  return schema;  
}
