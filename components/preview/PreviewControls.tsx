'use client';

import { ZoomIn, ZoomOut, Edit3, Download, Trash2, Copy, Star } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils/cn';
import type { Component } from '@/types';

interface PreviewControlsProps {
  component: Component;
  zoom: number;
  backgroundColor: string;
  onZoomChange: (zoom: number) => void;
  onBackgroundColorChange: (color: string) => void;
  onEdit: () => void;
  onExport: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

const ZOOM_LEVELS = [50, 75, 100, 125, 150];

export function PreviewControls({
  component,
  zoom,
  backgroundColor,
  onZoomChange,
  onBackgroundColorChange,
  onEdit,
  onExport,
  onDelete,
  onDuplicate,
  isFavorite,
  onToggleFavorite,
}: PreviewControlsProps) {
  const currentZoomIndex = ZOOM_LEVELS.indexOf(zoom);

  const handleZoomIn = () => {
    const nextIndex = Math.min(currentZoomIndex + 1, ZOOM_LEVELS.length - 1);
    onZoomChange(ZOOM_LEVELS[nextIndex]);
  };

  const handleZoomOut = () => {
    const prevIndex = Math.max(currentZoomIndex - 1, 0);
    onZoomChange(ZOOM_LEVELS[prevIndex]);
  };

  return (
    <div className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">{component.name}</h2>
          <button
            onClick={onToggleFavorite}
            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle favorite"
          >
            <Star
              className={cn('w-4 h-4', isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400 dark:text-gray-500')}
            />
          </button>
        </div>
        <div className="h-4 w-px bg-gray-300 dark:bg-gray-600" />
        <Button onClick={onEdit} variant="secondary" size="sm">
          <Edit3 className="w-4 h-4 mr-2" />
          Edit
        </Button>
        <Button onClick={onDuplicate} variant="secondary" size="sm">
          <Copy className="w-4 h-4 mr-2" />
          Duplicate
        </Button>
        <Button onClick={onExport} variant="secondary" size="sm">
          <Download className="w-4 h-4 mr-2" />
          Export PNG
        </Button>
        <Button onClick={onDelete} variant="danger" size="sm">
          <Trash2 className="w-4 h-4 mr-2" />
          Delete
        </Button>
      </div>

      <div className="flex items-center gap-4">
        {/* Background Color Picker */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 dark:text-gray-300">Background:</span>
          <input
            type="color"
            value={backgroundColor}
            onChange={(e) => onBackgroundColorChange(e.target.value)}
            className="w-8 h-8 rounded border border-gray-300 dark:border-gray-600 cursor-pointer"
          />
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-2">
          <Button
            onClick={handleZoomOut}
            variant="ghost"
            size="sm"
            disabled={currentZoomIndex === 0}
            className="px-2"
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 min-w-[60px] text-center">
            {zoom}%
          </span>
          <Button
            onClick={handleZoomIn}
            variant="ghost"
            size="sm"
            disabled={currentZoomIndex === ZOOM_LEVELS.length - 1}
            className="px-2"
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
