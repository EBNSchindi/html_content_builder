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
    <div className="w-[320px] h-full bg-sidebar-bg backdrop-blur-xl border-r border-sidebar-border flex flex-col shadow-xl">
      {/* Header with gradient */}
      <div className="p-5 border-b border-sidebar-border bg-gradient-to-br from-primary-50/30 to-transparent">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-primary-700 shadow-lg shadow-primary-500/30 flex items-center justify-center">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-primary-700 to-primary-600 bg-clip-text text-transparent">
              PPT Components
            </h1>
            <p className="text-xs text-gray-500">Component Builder</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-3">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 z-10" />
          <Input
            type="text"
            placeholder="Search components..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 pr-10 h-10 bg-white/80"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-gray-200/80 transition-all duration-200 z-10"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          )}
        </div>

        {/* New Component Button */}
        <Button
          onClick={onNewComponent}
          className="w-full shadow-lg"
          size="sm"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Component
        </Button>
      </div>

      {/* Project Tree */}
      <div className="flex-1 overflow-y-auto p-2">
        <ProjectTree searchQuery={searchQuery} />
      </div>
    </div>
  );
}
