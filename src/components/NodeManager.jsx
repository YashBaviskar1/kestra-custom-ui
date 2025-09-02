// src/components/NodeManager.jsx
import React, { useState } from 'react';
import Canvas from './Canvas';
import Pallate from './Pallate';
import BlockPalette from './BlockPalette';

const NodeManager = () => {
  const [nodes, setNodes] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [showBlockPalette, setShowBlockPalette] = useState(false);

  const handleAddBlock = (block) => {
    const newBlock = {
      id: `node-${nodes.length + 1}`,
      type: 'workBlock',
      position: { x: 250, y: 150 },
      data: { label: block.name || `WorkBlock ${nodes.length + 1}`, description: 'A new block' },
    };
    setNodes((prev) => [...prev, newBlock]);
    setShowBlockPalette(false);
  };

  const handleDeleteLastBlock = () => {
    setNodes((prev) => prev.slice(0, -1));
    setSelectedNode(null);
  };
  
  const toggleBlockPalette = () => {
    setShowBlockPalette(!showBlockPalette);
  };

  return (
    <div className="flex flex-1">
      <Pallate onAdd={toggleBlockPalette} onDelete={handleDeleteLastBlock} />
      
      <div className="flex flex-1 relative">
        <Canvas
          nodes={nodes}
          setNodes={setNodes}
          onNodeClick={setSelectedNode}
          onAddBlockClick={toggleBlockPalette}
        />
      </div>
      
      {showBlockPalette && (
        <BlockPalette onSelect={handleAddBlock} />
      )}
    </div>
  );
};

export default NodeManager;