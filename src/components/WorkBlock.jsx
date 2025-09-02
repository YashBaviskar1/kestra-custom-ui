// WorkBlock.jsx
import React from 'react';

const WorkBlock = ({ data }) => {
  const { id, type } = data;

  return (
    <div className="bg-white border-2 border-gray-300 rounded-lg p-4 shadow-md w-48 text-sm">
      <div className="font-bold mb-2">WorkBlock</div>
      <p><span className="font-medium">ID:</span> {id}</p>
      <p><span className="font-medium">Type:</span> {type}</p>
    </div>
  );
};

export default WorkBlock;
