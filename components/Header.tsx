
import React from 'react';
import { BananaIcon } from './icons/BananaIcon';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center">
        <BananaIcon className="h-8 w-8 text-yellow-400 mr-3" />
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
          Nano <span className="text-yellow-500">Banana</span>
        </h1>
      </div>
    </header>
  );
};
