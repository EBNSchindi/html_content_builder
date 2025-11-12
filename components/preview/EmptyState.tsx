'use client';

import { FileText } from 'lucide-react';

export function EmptyState() {
  return (
    <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100/50">
      <div className="text-center max-w-md px-6">
        <div className="relative mb-6">
          <div className="absolute inset-0 blur-2xl opacity-30 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full"></div>
          <div className="relative bg-gradient-to-br from-primary-100 to-primary-200 rounded-3xl p-6 shadow-lg">
            <FileText className="w-16 h-16 text-primary-600 mx-auto" />
          </div>
        </div>
        <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
          No component selected
        </h3>
        <p className="text-base text-gray-600 leading-relaxed">
          Select a component from the sidebar or create a new one to get started with your presentation
        </p>
      </div>
    </div>
  );
}
