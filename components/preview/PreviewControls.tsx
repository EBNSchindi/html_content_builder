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
    <div className="border-b border-gray-200/50 bg-white/80 backdrop-blur-lg px-6 py-4 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <h2 className="text-base font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            {component.name}
          </h2>
          <button
            onClick={onToggleFavorite}
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-all duration-200 hover:scale-110 active:scale-95"
            aria-label="Toggle favorite"
          >
            <Star
              className={cn(
                'w-5 h-5 transition-all duration-200',
                isFavorite ? 'fill-amber-400 text-amber-400 drop-shadow-sm' : 'text-gray-400 hover:text-amber-400'
              )}
            />
          </button>
        </div>
        <div className="h-6 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent" />
        <div className="flex items-center gap-2">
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
      </div>

      <div className="flex items-center gap-4">
        {/* Background Color Picker */}
        <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-3 py-2 border border-gray-200">
          <span className="text-sm font-medium text-gray-700">Background:</span>
          <input
            type="color"
            value={backgroundColor}
            onChange={(e) => onBackgroundColorChange(e.target.value)}
            className="w-8 h-8 rounded-lg border-2 border-gray-300 cursor-pointer hover:border-primary-400 transition-all duration-200"
          />
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2 border border-gray-200">
          <Button
            onClick={handleZoomOut}
            variant="ghost"
            size="sm"
            disabled={currentZoomIndex === 0}
            className="px-2 h-8"
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="text-sm font-bold text-gray-900 min-w-[60px] text-center bg-white px-3 py-1 rounded-md border border-gray-200">
            {zoom}%
          </span>
          <Button
            onClick={handleZoomIn}
            variant="ghost"
            size="sm"
            disabled={currentZoomIndex === ZOOM_LEVELS.length - 1}
            className="px-2 h-8"
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
