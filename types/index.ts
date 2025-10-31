// Global TypeScript definitions for the project

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Board {
  id: string;
  title: string;
  description?: string;
  color?: string;
  isPublic: boolean;
  ownerId: string;
  owner: User;
  members: User[];
  lists: List[];
  createdAt: Date;
  updatedAt: Date;
}

export interface List {
  id: string;
  title: string;
  position: number;
  boardId: string;
  board: Board;
  cards: Card[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Card {
  id: string;
  title: string;
  description?: string;
  position: number;
  dueDate?: Date;
  labels: Label[];
  listId: string;
  list: List;
  assignees: User[];
  attachments: Attachment[];
  aiTags: AITag[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Label {
  id: string;
  name: string;
  color: string;
  boardId: string;
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  size: number;
  mimeType: string;
  cardId: string;
  uploadedById: string;
  uploadedBy: User;
  metadata?: AttachmentMetadata;
  createdAt: Date;
}

export interface AttachmentMetadata {
  width?: number;
  height?: number;
  duration?: number;
  textContent?: string; // For AI search
}

export interface AITag {
  id: string;
  name: string;
  confidence: number;
  cardId: string;
  createdAt: Date;
}

// Real-time event types
export interface RealtimeEvent {
  type: 'board_updated' | 'list_created' | 'list_updated' | 'list_deleted' 
       | 'card_created' | 'card_updated' | 'card_deleted' | 'card_moved';
  boardId: string;
  data: any;
  userId: string;
  timestamp: Date;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}