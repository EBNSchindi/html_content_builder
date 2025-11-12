'use client';

import { FileText } from 'lucide-react';

export function EmptyState() {
  return (
    <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center">
        <FileText className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
          No component selected
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Select a component from the sidebar or create a new one to get started
        </p>
      </div>
    </div>
  );
}
