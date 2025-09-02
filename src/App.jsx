// src/App.jsx
import React, { useState } from 'react';
import Frontage from './components/Frontage';
import Sidebar from './components/Sidebar';
import NodeManager from './components/NodeManager';

const App = () => {
  const flow = {
    id: 'my_workflow',
    namespace: 'kestra-custom-ui-main',
  };

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="h-screen flex flex-col">
      <Frontage flow={flow} onToggleSidebar={toggleSidebar} />
      <div className="flex flex-1">
        {isSidebarOpen && <Sidebar />}
        <NodeManager />
      </div>
    </div>
  );
};

export default App;