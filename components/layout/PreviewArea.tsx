'use client';

import { ComponentPreview } from '@/components/preview/ComponentPreview';
import { PreviewControls } from '@/components/preview/PreviewControls';
import { EmptyState } from '@/components/preview/EmptyState';
import type { Component } from '@/types';

interface PreviewAreaProps {
  selectedComponent: Component | null;
  zoom: number;
  backgroundColor: string;
  onZoomChange: (zoom: number) => void;
  onBackgroundColorChange: (color: string) => void;
  onEdit: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onExport: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function PreviewArea({
  selectedComponent,
  zoom,
  backgroundColor,
  onZoomChange,
  onBackgroundColorChange,
  onEdit,
  onDelete,
  onDuplicate,
  onExport,
  isFavorite,
  onToggleFavorite,
}: PreviewAreaProps) {
  if (!selectedComponent) {
    return <EmptyState />;
  }

  return (
    <div className="flex-1 h-full flex flex-col bg-gradient-to-br from-gray-50 to-gray-100/50">
      {/* Controls */}
      <PreviewControls
        component={selectedComponent}
        zoom={zoom}
        backgroundColor={backgroundColor}
        onZoomChange={onZoomChange}
        onBackgroundColorChange={onBackgroundColorChange}
        onEdit={onEdit}
        onDelete={onDelete}
        onDuplicate={onDuplicate}
        onExport={onExport}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
      />

      {/* Preview with modern styling */}
      <div className="flex-1 overflow-auto p-8">
        <ComponentPreview
          component={selectedComponent}
          zoom={zoom}
          backgroundColor={backgroundColor}
        />
      </div>
    </div>
  );
}
