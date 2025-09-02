// Pallate.jsx
import React, { useEffect, useState } from "react";

const Pallate = ({ onAdd, onDelete }) => {
  const [plugins, setPlugins] = useState([]);

  // Fetch plugin list from Kestra API
  useEffect(() => {
    const fetchPlugins = async () => {
      try {
        const res = await fetch("/api/v1/plugins"); // adjust API URL if needed
        const data = await res.json();

        // Flatten out all task plugins
        const taskPlugins = data.flatMap((plugin) =>
          plugin.tasks.map((task) => ({
            label: task.cls.split(".").slice(-1)[0], // last part of class name as label
            type: task.cls,
            defaults: {}, // optional: can prefill based on schema if you want
          }))
        );

        setPlugins(taskPlugins);
      } catch (err) {
        console.error("Failed to fetch plugins:", err);
      }
    };

    fetchPlugins();
  }, []);

  return (
    <div className="p-4 bg-gray-50 border-r w-56">
      <h2 className="text-lg font-semibold mb-4">Palette</h2>

      {plugins.length === 0 && (
        <p className="text-gray-500 text-sm">Loading plugins...</p>
      )}

      {plugins.map((plugin) => (
        <button
          key={plugin.type}
          onClick={() =>
            onAdd({
              id: Math.random().toString(36).substr(2, 9),
              type: plugin.type,
              values: plugin.defaults,
            })
          }
          className="mb-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 w-full text-left"
        >
          ➕ {plugin.label}
        </button>
      ))}

      <button
        onClick={onDelete}
        className="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 w-full"
      >
        🗑️ Delete WorkBlock
      </button>
    </div>
  );
};

export default Pallate;
