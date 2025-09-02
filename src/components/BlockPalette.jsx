// src/components/BlockPalette.jsx
import React, { useState } from 'react';
import {
  ChatBubbleBottomCenterTextIcon,
  GlobeAltIcon,
  ArrowsRightLeftIcon,
  CodeBracketIcon,
  CommandLineIcon,
  UserIcon,
} from '@heroicons/react/24/outline';

const categories = [
  { name: 'AI', icon: ChatBubbleBottomCenterTextIcon, blocks: ['Build autonomous agents'] },
  { name: 'Action in an app', icon: GlobeAltIcon, blocks: ['Google Sheets', 'Telegram', 'Notion'] },
  { name: 'Data transformation', icon: ArrowsRightLeftIcon, blocks: ['Manipulate, filter or convert data'] },
  { name: 'Flow', icon: ArrowsRightLeftIcon, blocks: ['Branch, merge or loop the flow'] },
  { name: 'Core', icon: CodeBracketIcon, blocks: ['Run code', ' make HTTP requests', ' set webhooks'] },
  { name: 'Human in the loop', icon: UserIcon, blocks: ['Wait for approval or human input'] },
];

const BlockPalette = ({ onSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.blocks.some(block => block.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="w-96 bg-white border-l border-gray-200 flex flex-col p-4">
      <h2 className="text-xl font-bold mb-4">What happens next?</h2>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search nodes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="flex-1 overflow-y-auto space-y-4">
        {filteredCategories.map(category => {
          const Icon = category.icon;
          return (
            <div key={category.name}>
              <div className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
                <Icon className="h-4 w-4" />
                <span>{category.name}</span>
              </div>
              <ul className="space-y-2">
                {category.blocks.map((block, index) => (
                  <li
                    key={index}
                    onClick={() => onSelect({ name: block, category: category.name })}
                    className="p-3 bg-gray-50 rounded-md cursor-pointer hover:bg-gray-100 transition-colors duration-200 flex justify-between items-center"
                  >
                    <span>{block}</span>
                    <ArrowsRightLeftIcon className="h-4 w-4 text-gray-400" />
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BlockPalette;