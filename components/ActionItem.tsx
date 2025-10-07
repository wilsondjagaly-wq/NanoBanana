
import React from 'react';
import type { ActionItem as ActionItemType } from '../types';
import { UserIcon } from './icons/UserIcon';
import { CalendarIcon } from './icons/CalendarIcon';

interface ActionItemProps {
  item: ActionItemType;
}

export const ActionItem: React.FC<ActionItemProps> = ({ item }) => {
  return (
    <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
      <p className="font-medium text-blue-800">{item.task}</p>
      <div className="flex items-center space-x-4 mt-2 text-sm text-blue-700">
        {item.assignee && (
          <div className="flex items-center">
            <UserIcon className="h-4 w-4 mr-1.5" />
            <span>{item.assignee}</span>
          </div>
        )}
        {item.dueDate && (
          <div className="flex items-center">
            <CalendarIcon className="h-4 w-4 mr-1.5" />
            <span>{item.dueDate}</span>
          </div>
        )}
      </div>
    </div>
  );
};
