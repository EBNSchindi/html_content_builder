'use client';

import { FileCode, Star, ChevronRight, ChevronDown, Folder } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import type { Component, ComponentFolder } from '@/types';

interface ComponentNodeProps {
  component: Component;
  isSelected: boolean;
  isFavorite: boolean;
  onSelect: () => void;
  onToggleFavorite: () => void;
}

export function ComponentNode({
  component,
  isSelected,
  isFavorite,
  onSelect,
  onToggleFavorite,
}: ComponentNodeProps) {
  return (
    <div
      className={cn(
        'group flex items-center gap-3 px-3 py-2.5 mx-1 cursor-pointer transition-all duration-200',
        'rounded-lg hover:bg-sidebar-hover hover:shadow-sm',
        isSelected && 'bg-sidebar-selected border-l-2 border-primary-500 shadow-sm'
      )}
      onClick={onSelect}
    >
      <div className={cn(
        'p-1.5 rounded-md transition-all duration-200',
        isSelected ? 'bg-primary-100 text-primary-600' : 'bg-gray-100 text-gray-500 group-hover:bg-primary-50 group-hover:text-primary-500'
      )}>
        <FileCode className="w-4 h-4 flex-shrink-0" />
      </div>
      <span className={cn(
        'flex-1 text-sm truncate transition-colors',
        isSelected ? 'text-gray-900 font-semibold' : 'text-gray-700 font-medium'
      )}>
        {component.name}
      </span>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite();
        }}
        className={cn(
          'p-1 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110 active:scale-95',
          isFavorite && 'opacity-100'
        )}
      >
        <Star
          className={cn(
            'w-4 h-4',
            isFavorite ? 'fill-amber-400 text-amber-400' : 'text-gray-400 hover:text-amber-400'
          )}
        />
      </button>
    </div>
  );
}

interface FolderNodeProps {
  folder: ComponentFolder;
  isExpanded: boolean;
  onToggle: () => void;
  children?: React.ReactNode;
}

export function FolderNode({ folder, isExpanded, onToggle, children }: FolderNodeProps) {
  return (
    <div>
      <div
        className="flex items-center gap-3 px-3 py-2.5 mx-1 cursor-pointer hover:bg-sidebar-hover rounded-lg transition-all duration-200 group"
        onClick={onToggle}
      >
        <div className="transition-transform duration-200">
          {isExpanded ? (
            <ChevronDown className="w-4 h-4 text-gray-500 flex-shrink-0" />
          ) : (
            <ChevronRight className="w-4 h-4 text-gray-500 flex-shrink-0" />
          )}
        </div>
        <div className="p-1.5 rounded-md bg-amber-100 text-amber-600 group-hover:bg-amber-200 transition-all duration-200">
          <Folder className="w-4 h-4 flex-shrink-0" />
        </div>
        <span className="flex-1 text-sm font-semibold text-gray-700 truncate group-hover:text-gray-900 transition-colors">
          {folder.name}
        </span>
      </div>
      {isExpanded && <div className="pl-4 mt-1">{children}</div>}
    </div>
  );
}
