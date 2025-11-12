'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { PreviewArea } from '@/components/layout/PreviewArea';
import { CodeEditor } from '@/components/editor/CodeEditor';
import { NewComponentModal } from '@/components/modals/NewComponentModal';
import { DeleteConfirmModal } from '@/components/modals/DeleteConfirmModal';
import { ProjectTreeContext } from '@/components/sidebar/ProjectTree';
import ComponentLibrary from '@/components/library/ComponentLibrary';
import { useComponents } from '@/lib/hooks/useComponents';
import { useLocalStorage } from '@/lib/hooks/useLocalStorage';
import { STORAGE_KEYS } from '@/lib/storage/storageKeys';
import { exportComponentToPng } from '@/lib/utils/export';
import type { AppState, ComponentTemplate } from '@/types';
import type { ComponentTemplate as LibraryTemplate } from '@/constants/componentLibraryTemplates';

const DEFAULT_APP_STATE: AppState = {
  selectedComponentId: null,
  isEditing: false,
  sidebarWidth: 300,
  previewZoom: 100,
  previewBackgroundColor: '#ffffff',
  searchQuery: '',
};

export default function Home() {
  const [appState, setAppState] = useLocalStorage<AppState>(
    STORAGE_KEYS.APP_STATE,
    DEFAULT_APP_STATE
  );

  const [isNewComponentModalOpen, setIsNewComponentModalOpen] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const {
    projectData,
    isLoaded,
    createComponent,
    updateComponent,
    deleteComponent,
    duplicateComponent,
    getComponent,
    toggleFavorite,
    isFavorite,
  } = useComponents();

  const selectedComponent = appState.selectedComponentId
    ? getComponent(appState.selectedComponentId)
    : null;

  // Update app state helper
  const updateAppState = (updates: Partial<AppState>) => {
    setAppState((prev) => ({ ...prev, ...updates }));
  };

  // Handle component creation
  const handleCreateComponent = (name: string, html: string, css: string) => {
    const newComponent = createComponent(name, html, css);
    updateAppState({ selectedComponentId: newComponent.id });
  };

  const handleCreateComponentFromTemplate = (name: string, template: ComponentTemplate) => {
    const newComponent = createComponent(name, template.html, template.css);
    updateAppState({ selectedComponentId: newComponent.id });
  };

  // Handle component edit
  const handleEditComponent = () => {
    setIsEditorOpen(true);
  };

  // Handle component save
  const handleSaveComponent = (updates: { name: string; html: string; css: string }) => {
    if (appState.selectedComponentId) {
      updateComponent(appState.selectedComponentId, updates);
    }
  };

  // Handle component delete
  const handleDeleteComponent = () => {
    if (appState.selectedComponentId) {
      deleteComponent(appState.selectedComponentId);
      updateAppState({ selectedComponentId: null });
    }
  };

  // Handle component duplicate
  const handleDuplicateComponent = () => {
    if (appState.selectedComponentId) {
      const newComponent = duplicateComponent(appState.selectedComponentId);
      if (newComponent) {
        updateAppState({ selectedComponentId: newComponent.id });
      }
    }
  };

  // Handle export to PNG
  const handleExportComponent = async () => {
    if (selectedComponent) {
      try {
        await exportComponentToPng(selectedComponent);
      } catch (error) {
        console.error('Export failed:', error);
        alert('Failed to export component. Please try again.');
      }
    }
  };

  // Handle toggle favorite
  const handleToggleFavorite = () => {
    if (appState.selectedComponentId) {
      toggleFavorite(appState.selectedComponentId);
    }
  };

  // Handle template selection from library
  const handleSelectLibraryTemplate = (template: LibraryTemplate) => {
    const newComponent = createComponent(
      template.name,
      template.html,
      template.css
    );

    // Update with additional properties
    updateComponent(newComponent.id, {
      width: template.width || 800,
      height: template.height || 600,
      category: template.category,
    });

    updateAppState({ selectedComponentId: newComponent.id });
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + N: New component
      if ((e.metaKey || e.ctrlKey) && e.key === 'n') {
        e.preventDefault();
        setIsNewComponentModalOpen(true);
      }

      // Cmd/Ctrl + E: Edit component
      if ((e.metaKey || e.ctrlKey) && e.key === 'e' && selectedComponent) {
        e.preventDefault();
        handleEditComponent();
      }

      // Cmd/Ctrl + D: Duplicate component
      if ((e.metaKey || e.ctrlKey) && e.key === 'd' && selectedComponent) {
        e.preventDefault();
        handleDuplicateComponent();
      }

      // Delete: Delete component
      if (e.key === 'Delete' && selectedComponent && !isEditorOpen) {
        e.preventDefault();
        setIsDeleteModalOpen(true);
      }

      // Escape: Close modals
      if (e.key === 'Escape') {
        setIsNewComponentModalOpen(false);
        setIsEditorOpen(false);
        setIsDeleteModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedComponent, isEditorOpen]);

  if (!isLoaded) {
    return (
      <div className="w-screen h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <ProjectTreeContext.Provider
      value={{
        selectedComponentId: appState.selectedComponentId,
        setSelectedComponentId: (id) => updateAppState({ selectedComponentId: id }),
      }}
    >
      <div className="w-screen h-screen flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          searchQuery={appState.searchQuery}
          onSearchChange={(query) => updateAppState({ searchQuery: query })}
          onNewComponent={() => setIsNewComponentModalOpen(true)}
        />

        {/* Preview Area */}
        <PreviewArea
          selectedComponent={selectedComponent || null}
          zoom={appState.previewZoom}
          backgroundColor={appState.previewBackgroundColor}
          isFavorite={selectedComponent ? isFavorite(selectedComponent.id) : false}
          onZoomChange={(zoom) => updateAppState({ previewZoom: zoom })}
          onBackgroundColorChange={(color) =>
            updateAppState({ previewBackgroundColor: color })
          }
          onEdit={handleEditComponent}
          onExport={handleExportComponent}
          onDelete={() => setIsDeleteModalOpen(true)}
          onDuplicate={handleDuplicateComponent}
          onToggleFavorite={handleToggleFavorite}
        />

        {/* Component Library */}
        <ComponentLibrary onSelectTemplate={handleSelectLibraryTemplate} />

        {/* Modals */}
        <NewComponentModal
          isOpen={isNewComponentModalOpen}
          onClose={() => setIsNewComponentModalOpen(false)}
          onCreateComponent={handleCreateComponentFromTemplate}
        />

        <CodeEditor
          isOpen={isEditorOpen}
          component={selectedComponent || null}
          onClose={() => setIsEditorOpen(false)}
          onSave={handleSaveComponent}
        />

        <DeleteConfirmModal
          isOpen={isDeleteModalOpen}
          componentName={selectedComponent?.name || ''}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={handleDeleteComponent}
        />
      </div>
    </ProjectTreeContext.Provider>
  );
}
