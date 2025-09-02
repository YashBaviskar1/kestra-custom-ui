// src/components/NodeConfigPanel.jsx
import React from 'react';

const NodeConfigPanel = ({ selectedNode, onClose }) => {
  if (!selectedNode) {
    return null; // Don't render if no node is selected
  }

  return (
    <div className="w-96 bg-white border-l border-gray-200 flex flex-col p-4 shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">{selectedNode.data.label}</h2>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">
        {/* Placeholder for configuration options */}
        <p className="text-gray-600">Configuration options for this node will go here.</p>
        <p className="text-sm mt-2 text-gray-500">Node ID: {selectedNode.id}</p>
      </div>
    </div>
  );
};

export default NodeConfigPanel;