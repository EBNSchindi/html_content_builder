export interface Component {
  id: string;
  name: string;
  html: string;
  css: string;
  category?: string;
  tags?: string[];
  folderId?: string | null;
  thumbnail?: string;
  createdAt: string;
  updatedAt: string;
  width?: number;
  height?: number;
  backgroundColor?: string;
}

export interface ComponentFolder {
  id: string;
  name: string;
  parentId: string | null;
  isExpanded: boolean;
  createdAt: string;
}

export interface ProjectStructure {
  folders: ComponentFolder[];
  components: Component[];
  recentComponents: string[];
  favorites: string[];
}

export interface AppState {
  selectedComponentId: string | null;
  isEditing: boolean;
  sidebarWidth: number;
  previewZoom: number;
  previewBackgroundColor: string;
  searchQuery: string;
}

export type ComponentTemplate = Omit<Component, 'id' | 'createdAt' | 'updatedAt'>;
