// src/components/Frontage.jsx
import React from 'react';

const Frontage = ({ flow, onToggleSidebar }) => {
  return (
    <div className="flex justify-between items-center bg-white border-b border-gray-200 p-4">
      <div className="flex items-center space-x-4">
        <button onClick={onToggleSidebar} className="p-1 text-gray-500 hover:bg-gray-100 transition-colors duration-200">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
        <div className="text-xl font-bold text-gray-800">
          <span className="text-blue-500">Kestra</span>
        </div>
        <button className="p-1 rounded-full text-gray-500 hover:bg-gray-100 transition-colors duration-200">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
      <div className="flex-1 flex justify-center items-center">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-gray-500">
            {flow.namespace}
          </span>
          <span className="text-lg font-bold text-gray-800">
            {flow.id}
          </span>
          <span className="text-sm text-gray-400">
            + Add tag
          </span>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">Inactive</span>
          <label htmlFor="toggle-status" className="flex items-center cursor-pointer">
            <div className="relative">
              <input type="checkbox" id="toggle-status" className="sr-only" />
              <div className="block bg-gray-300 w-10 h-6 rounded-full"></div>
              <div className="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform"></div>
            </div>
          </label>
        </div>
        <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors duration-200">
          Share
        </button>
        <button className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-green-600 transition-colors duration-200">
          Save
        </button>
      </div>
    </div>
  );
};

export default Frontage;