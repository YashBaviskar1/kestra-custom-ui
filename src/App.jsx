// App.jsx
import React, { useState } from 'react';
import Frontage from './components/Frontage';
import Pallate from './components/Pallate';
import Canvas from './components/Canvas';

const App = () => {
  const flow = {
    id: 'name_of_flow',
    namespace: 'company.name',
  };

  const [blocks, setBlocks] = useState([]);

  // Let Pallate tell us what block to add
  const handleAddBlock = (newBlock) => {
    setBlocks((prev) => [...prev, newBlock]);
  };

  const handleDeleteBlock = () => {
    setBlocks((prev) => prev.slice(0, -1));
  };

  return (
    <div className="h-screen flex flex-col">
      <Frontage flow={flow} />
      <div className="flex flex-1">
        <Pallate onAdd={handleAddBlock} onDelete={handleDeleteBlock} />
        <Canvas blocks={blocks} />
      </div>
    </div>
  );
};

export default App;
