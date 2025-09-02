// src/components/Sidebar.jsx
import React from 'react';
import {
  HomeIcon,
  UserIcon,
  DocumentDuplicateIcon,
  VariableIcon,
  QuestionMarkCircleIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline';

const navItems = [
  { name: 'Overview', icon: HomeIcon, current: false },
  { name: 'Personal', icon: UserIcon, current: true },
  { name: 'Admin Panel', icon: ChartBarIcon, current: false },
  { name: 'Templates', icon: DocumentDuplicateIcon, current: false },
  { name: 'Variables', icon: VariableIcon, current: false },
  { name: 'Help', icon: QuestionMarkCircleIcon, current: false },
];

const Sidebar = () => {
  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.name}
              href="#"
              className={`flex items-center space-x-2 p-2 rounded-md transition-colors duration-200 ${
                item.current ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <Icon className="h-6 w-6" />
              <span>{item.name}</span>
            </a>
          );
        })}
      </div>
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-full bg-gray-400 flex items-center justify-center text-white font-bold">
            DK
          </div>
          <div>
            <div className="font-semibold text-gray-800">Darshan Korde</div>
            <div className="text-sm text-gray-500">n8n.io</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;