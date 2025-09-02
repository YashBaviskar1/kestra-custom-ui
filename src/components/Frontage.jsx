// Frontage.jsx
import React from 'react';

const Frontage = ({ flow }) => {
  return (
    <div className="w-full flex justify-between items-center px-6 py-4 bg-gray-100 border-b">
      <div className="text-gray-600 font-medium">Namespace: {flow.namespace}</div>
      <h1 className="text-2xl font-bold">{flow.id}</h1>
    </div>
  );
};

export default Frontage;
