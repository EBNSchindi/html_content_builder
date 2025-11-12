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
        'group flex items-center gap-2 px-3 py-2 cursor-pointer transition-colors',
        'hover:bg-sidebar-hover',
        isSelected && 'bg-sidebar-selected'
      )}
      onClick={onSelect}
    >
      <FileCode className="w-4 h-4 text-gray-500 flex-shrink-0" />
      <span className="flex-1 text-sm text-gray-700 truncate">{component.name}</span>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite();
        }}
        className={cn(
          'p-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity',
          isFavorite && 'opacity-100'
        )}
      >
        <Star
          className={cn(
            'w-3.5 h-3.5',
            isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'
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
        className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-sidebar-hover transition-colors"
        onClick={onToggle}
      >
        {isExpanded ? (
          <ChevronDown className="w-4 h-4 text-gray-500 flex-shrink-0" />
        ) : (
          <ChevronRight className="w-4 h-4 text-gray-500 flex-shrink-0" />
        )}
        <Folder className="w-4 h-4 text-gray-500 flex-shrink-0" />
        <span className="flex-1 text-sm font-medium text-gray-700 truncate">
          {folder.name}
        </span>
      </div>
      {isExpanded && <div className="pl-4">{children}</div>}
    </div>
  );
}
