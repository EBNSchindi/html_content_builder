'use client';

import { useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { ProjectTree } from '@/components/sidebar/ProjectTree';
import { cn } from '@/lib/utils/cn';

interface SidebarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onNewComponent: () => void;
}

export function Sidebar({ searchQuery, onSearchChange, onNewComponent }: SidebarProps) {
  return (
    <div className="w-[300px] h-full bg-sidebar-bg border-r border-sidebar-border flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
          PPT Components
        </h1>

        {/* Search Bar */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
          <Input
            type="text"
            placeholder="Search components..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 pr-9 h-9"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              <X className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500" />
            </button>
          )}
        </div>

        {/* New Component Button */}
        <Button
          onClick={onNewComponent}
          className="w-full"
          size="sm"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Component
        </Button>
      </div>

      {/* Project Tree */}
      <div className="flex-1 overflow-y-auto">
        <ProjectTree searchQuery={searchQuery} />
      </div>
    </div>
  );
}
