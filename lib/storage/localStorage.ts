import type { ProjectStructure, AppState } from '@/types';
import { STORAGE_KEYS } from './storageKeys';

// Check if we're in a browser environment
const isBrowser = typeof window !== 'undefined';

export class StorageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'StorageError';
  }
}

// Get project data from local storage
export function getProjectData(): ProjectStructure {
  if (!isBrowser) {
    return getDefaultProjectData();
  }

  try {
    const data = localStorage.getItem(STORAGE_KEYS.PROJECT_DATA);
    if (!data) {
      return getDefaultProjectData();
    }
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading project data from localStorage:', error);
    return getDefaultProjectData();
  }
}

// Save project data to local storage
export function saveProjectData(data: ProjectStructure): void {
  if (!isBrowser) return;

  try {
    localStorage.setItem(STORAGE_KEYS.PROJECT_DATA, JSON.stringify(data));
  } catch (error) {
    if (error instanceof Error && error.name === 'QuotaExceededError') {
      throw new StorageError('Storage quota exceeded. Please delete some components to free up space.');
    }
    throw new StorageError('Failed to save project data');
  }
}

// Get app state from local storage
export function getAppState(): AppState {
  if (!isBrowser) {
    return getDefaultAppState();
  }

  try {
    const data = localStorage.getItem(STORAGE_KEYS.APP_STATE);
    if (!data) {
      return getDefaultAppState();
    }
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading app state from localStorage:', error);
    return getDefaultAppState();
  }
}

// Save app state to local storage
export function saveAppState(state: AppState): void {
  if (!isBrowser) return;

  try {
    localStorage.setItem(STORAGE_KEYS.APP_STATE, JSON.stringify(state));
  } catch (error) {
    console.error('Error saving app state to localStorage:', error);
  }
}

// Default data factories
function getDefaultProjectData(): ProjectStructure {
  return {
    folders: [],
    components: [],
    recentComponents: [],
    favorites: [],
  };
}

function getDefaultAppState(): AppState {
  return {
    selectedComponentId: null,
    isEditing: false,
    sidebarWidth: 300,
    previewZoom: 100,
    previewBackgroundColor: '#ffffff',
    searchQuery: '',
  };
}

// Clear all storage (useful for reset)
export function clearStorage(): void {
  if (!isBrowser) return;

  try {
    localStorage.removeItem(STORAGE_KEYS.PROJECT_DATA);
    localStorage.removeItem(STORAGE_KEYS.APP_STATE);
  } catch (error) {
    console.error('Error clearing storage:', error);
  }
}

// Get storage usage estimate
export function getStorageUsage(): { used: number; total: number } | null {
  if (!isBrowser || !navigator.storage || !navigator.storage.estimate) {
    return null;
  }

  // This returns a promise, so we'll need to handle it differently
  return null;
}
