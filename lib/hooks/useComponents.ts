'use client';

import { useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Component, ComponentFolder, ProjectStructure } from '@/types';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS } from '../storage/storageKeys';

const DEFAULT_PROJECT: ProjectStructure = {
  folders: [],
  components: [],
  recentComponents: [],
  favorites: [],
};

export function useComponents() {
  const [projectData, setProjectData, isLoaded] = useLocalStorage<ProjectStructure>(
    STORAGE_KEYS.PROJECT_DATA,
    DEFAULT_PROJECT
  );

  // Create a new component
  const createComponent = useCallback(
    (name: string, html: string = '', css: string = '', folderId: string | null = null) => {
      const newComponent: Component = {
        id: uuidv4(),
        name,
        html,
        css,
        folderId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setProjectData((prev) => ({
        ...prev,
        components: [...prev.components, newComponent],
      }));

      return newComponent;
    },
    [setProjectData]
  );

  // Update an existing component
  const updateComponent = useCallback(
    (id: string, updates: Partial<Omit<Component, 'id' | 'createdAt'>>) => {
      setProjectData((prev) => ({
        ...prev,
        components: prev.components.map((comp) =>
          comp.id === id
            ? { ...comp, ...updates, updatedAt: new Date().toISOString() }
            : comp
        ),
      }));
    },
    [setProjectData]
  );

  // Delete a component
  const deleteComponent = useCallback(
    (id: string) => {
      setProjectData((prev) => ({
        ...prev,
        components: prev.components.filter((comp) => comp.id !== id),
        recentComponents: prev.recentComponents.filter((compId) => compId !== id),
        favorites: prev.favorites.filter((compId) => compId !== id),
      }));
    },
    [setProjectData]
  );

  // Duplicate a component
  const duplicateComponent = useCallback(
    (id: string) => {
      const component = projectData.components.find((comp) => comp.id === id);
      if (!component) return null;

      const newComponent: Component = {
        ...component,
        id: uuidv4(),
        name: `${component.name} (Copy)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setProjectData((prev) => ({
        ...prev,
        components: [...prev.components, newComponent],
      }));

      return newComponent;
    },
    [projectData.components, setProjectData]
  );

  // Get a component by ID
  const getComponent = useCallback(
    (id: string) => {
      return projectData.components.find((comp) => comp.id === id);
    },
    [projectData.components]
  );

  // Create a new folder
  const createFolder = useCallback(
    (name: string, parentId: string | null = null) => {
      const newFolder: ComponentFolder = {
        id: uuidv4(),
        name,
        parentId,
        isExpanded: true,
        createdAt: new Date().toISOString(),
      };

      setProjectData((prev) => ({
        ...prev,
        folders: [...prev.folders, newFolder],
      }));

      return newFolder;
    },
    [setProjectData]
  );

  // Delete a folder and optionally its contents
  const deleteFolder = useCallback(
    (id: string, deleteContents: boolean = false) => {
      setProjectData((prev) => {
        const newData = { ...prev };

        // Remove the folder
        newData.folders = newData.folders.filter((folder) => folder.id !== id);

        if (deleteContents) {
          // Remove all components in this folder
          newData.components = newData.components.filter((comp) => comp.folderId !== id);
        } else {
          // Move components to root (no folder)
          newData.components = newData.components.map((comp) =>
            comp.folderId === id ? { ...comp, folderId: null } : comp
          );
        }

        return newData;
      });
    },
    [setProjectData]
  );

  // Toggle folder expansion
  const toggleFolder = useCallback(
    (id: string) => {
      setProjectData((prev) => ({
        ...prev,
        folders: prev.folders.map((folder) =>
          folder.id === id ? { ...folder, isExpanded: !folder.isExpanded } : folder
        ),
      }));
    },
    [setProjectData]
  );

  // Add to recent components
  const addToRecent = useCallback(
    (id: string) => {
      setProjectData((prev) => {
        const filtered = prev.recentComponents.filter((compId) => compId !== id);
        return {
          ...prev,
          recentComponents: [id, ...filtered].slice(0, 10), // Keep only last 10
        };
      });
    },
    [setProjectData]
  );

  // Toggle favorite
  const toggleFavorite = useCallback(
    (id: string) => {
      setProjectData((prev) => {
        const isFavorite = prev.favorites.includes(id);
        return {
          ...prev,
          favorites: isFavorite
            ? prev.favorites.filter((compId) => compId !== id)
            : [...prev.favorites, id],
        };
      });
    },
    [setProjectData]
  );

  // Check if component is favorite
  const isFavorite = useCallback(
    (id: string) => {
      return projectData.favorites.includes(id);
    },
    [projectData.favorites]
  );

  return {
    projectData,
    isLoaded,
    createComponent,
    updateComponent,
    deleteComponent,
    duplicateComponent,
    getComponent,
    createFolder,
    deleteFolder,
    toggleFolder,
    addToRecent,
    toggleFavorite,
    isFavorite,
  };
}
