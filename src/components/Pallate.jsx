// src/components/Pallate.jsx
import React from 'react';

const Pallate = ({ onAdd, onDelete }) => {
  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col p-4">
      <h2 className="text-lg font-semibold mb-4">Palette</h2>
      <div className="space-y-2">
        <button
          onClick={onAdd}
          className="w-full py-2 px-4 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
        >
          Add WorkBlock
        </button>
        <button
          onClick={onDelete}
          className="w-full py-2 px-4 rounded-md text-sm font-medium text-red-600 bg-red-100 hover:bg-red-200 transition-colors duration-200"
        >
          Delete Selected WorkBlock
        </button>
      </div>
    </div>
  );
};

export default Pallate;