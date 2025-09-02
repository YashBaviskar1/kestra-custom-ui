// src/components/Canvas.jsx
import React, { useCallback } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  useEdgesState,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import WorkBlock from './WorkBlock';

const nodeTypes = {
  workBlock: WorkBlock,
};

const Canvas = ({ nodes, setNodes, onNodeClick, onAddBlockClick }) => {
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [setNodes]
  );
  
  const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), []);

  const handleNodeClick = useCallback((event, node) => {
    onNodeClick(node);
  }, [onNodeClick]);

  const handlePaneClick = useCallback(() => {
    onNodeClick(null);
  }, [onNodeClick]);

  return (
    <div style={{ flexGrow: 1, height: '100%', position: 'relative' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={handleNodeClick}
        onPaneClick={handlePaneClick}
        nodeTypes={nodeTypes}
        fitView
      >
        <Controls />
        <Background variant="dots" gap={25} size={1} />
      </ReactFlow>

      {nodes.length === 0 && (
        <div
          onClick={onAddBlockClick}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-32 border-2 border-dashed border-gray-400 rounded-lg flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-50 transition-colors duration-200"
        >
          <div className="text-4xl">+</div>
          <p>Add first step...</p>
        </div>
      )}
    </div>
  );
};

export default Canvas;