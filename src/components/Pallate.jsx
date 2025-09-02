// Pallate.jsx
import React from 'react';

const Pallate = ({ onAdd, onDelete }) => {
  return (
    <div className="p-4 bg-gray-50 border-r w-48">
      <h2 className="text-lg font-semibold mb-4">Palette</h2>
      <button
        onClick={onAdd}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 w-full"
      >
        Add WorkBlock
      </button>
      
      <button
        onClick={onDelete}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 w-full"
      >
        Delete WorkBlock
      </button>
    </div>
  );
};

export default Pallate;
