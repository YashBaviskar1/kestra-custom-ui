// src/components/WorkBlock.jsx
import React from 'react';
import { Handle, Position } from '@xyflow/react';

// Assuming you have a CSS file for styling
// import './WorkBlock.css';

const WorkBlock = ({ data }) => {
  return (
    <div
      style={{
        padding: '10px',
        border: '1px solid #ddd',
        borderRadius: '5px',
        background: 'white',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
        minWidth: '150px',
      }}
    >
      {/* Top Handle for incoming connections */}
      <Handle type="target" position={Position.Top} />

      {/* The main content of your block */}
      <div style={{ fontWeight: 'bold' }}>{data.label}</div>
      <div>{data.description}</div>

      {/* Bottom Handle for outgoing connections */}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default WorkBlock;