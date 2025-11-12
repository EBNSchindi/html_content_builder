'use client';

import { useContext, createContext } from 'react';
import { ComponentNode, FolderNode } from './ProjectNode';
import { useComponents } from '@/lib/hooks/useComponents';
import { Clock, Star as StarIcon } from 'lucide-react';
import type { Component } from '@/types';

interface ProjectTreeContextValue {
  selectedComponentId: string | null;
  setSelectedComponentId: (id: string | null) => void;
}

const ProjectTreeContext = createContext<ProjectTreeContextValue | null>(null);

export function useProjectTreeContext() {
  const context = useContext(ProjectTreeContext);
  if (!context) {
    throw new Error('useProjectTreeContext must be used within ProjectTreeProvider');
  }
  return context;
}

interface ProjectTreeProps {
  searchQuery: string;
}

export function ProjectTree({ searchQuery }: ProjectTreeProps) {
  const {
    projectData,
    isLoaded,
    toggleFolder,
    toggleFavorite,
    isFavorite,
    addToRecent,
  } = useComponents();

  // This context will be provided by the parent component
  const context = useContext(ProjectTreeContext);

  if (!isLoaded) {
    return (
      <div className="p-4 text-sm text-gray-500">
        Loading components...
      </div>
    );
  }

  // Filter components based on search query
  const filteredComponents = projectData.components.filter((comp) =>
    comp.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get components by folder
  const rootComponents = filteredComponents.filter((comp) => !comp.folderId);
  const folderComponents = (folderId: string) =>
    filteredComponents.filter((comp) => comp.folderId === folderId);

  // Get recent and favorite components
  const recentComponents = projectData.recentComponents
    .map((id) => projectData.components.find((comp) => comp.id === id))
    .filter((comp): comp is Component => comp !== undefined)
    .filter((comp) => comp.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .slice(0, 5);

  const favoriteComponents = projectData.favorites
    .map((id) => projectData.components.find((comp) => comp.id === id))
    .filter((comp): comp is Component => comp !== undefined)
    .filter((comp) => comp.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleSelectComponent = (id: string) => {
    if (context) {
      context.setSelectedComponentId(id);
      addToRecent(id);
    }
  };

  if (filteredComponents.length === 0) {
    return (
      <div className="p-4 text-sm text-gray-500 text-center">
        {searchQuery ? 'No components found' : 'No components yet'}
      </div>
    );
  }

  return (
    <div className="py-2">
      {/* Recent Section */}
      {!searchQuery && recentComponents.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-500 uppercase">
            <Clock className="w-3.5 h-3.5" />
            Recent
          </div>
          {recentComponents.map((comp) => (
            <ComponentNode
              key={comp.id}
              component={comp}
              isSelected={context?.selectedComponentId === comp.id}
              isFavorite={isFavorite(comp.id)}
              onSelect={() => handleSelectComponent(comp.id)}
              onToggleFavorite={() => toggleFavorite(comp.id)}
            />
          ))}
        </div>
      )}

      {/* Favorites Section */}
      {!searchQuery && favoriteComponents.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-500 uppercase">
            <StarIcon className="w-3.5 h-3.5" />
            Favorites
          </div>
          {favoriteComponents.map((comp) => (
            <ComponentNode
              key={comp.id}
              component={comp}
              isSelected={context?.selectedComponentId === comp.id}
              isFavorite={true}
              onSelect={() => handleSelectComponent(comp.id)}
              onToggleFavorite={() => toggleFavorite(comp.id)}
            />
          ))}
        </div>
      )}

      {/* All Components Section */}
      <div>
        <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase">
          All Components
        </div>

        {/* Root level components */}
        {rootComponents.map((comp) => (
          <ComponentNode
            key={comp.id}
            component={comp}
            isSelected={context?.selectedComponentId === comp.id}
            isFavorite={isFavorite(comp.id)}
            onSelect={() => handleSelectComponent(comp.id)}
            onToggleFavorite={() => toggleFavorite(comp.id)}
          />
        ))}

        {/* Folders */}
        {projectData.folders.map((folder) => {
          const components = folderComponents(folder.id);
          if (components.length === 0 && searchQuery) return null;

          return (
            <FolderNode
              key={folder.id}
              folder={folder}
              isExpanded={folder.isExpanded}
              onToggle={() => toggleFolder(folder.id)}
            >
              {components.map((comp) => (
                <ComponentNode
                  key={comp.id}
                  component={comp}
                  isSelected={context?.selectedComponentId === comp.id}
                  isFavorite={isFavorite(comp.id)}
                  onSelect={() => handleSelectComponent(comp.id)}
                  onToggleFavorite={() => toggleFavorite(comp.id)}
                />
              ))}
            </FolderNode>
          );
        })}
      </div>
    </div>
  );
}

export { ProjectTreeContext };
