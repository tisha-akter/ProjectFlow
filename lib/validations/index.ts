import { z } from 'zod';

// Board validation schemas
export const createBoardSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title too long'),
  description: z.string().max(500, 'Description too long').optional(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Invalid color format').optional(),
  isPublic: z.boolean().default(false),
});

export const updateBoardSchema = createBoardSchema.partial();

// List validation schemas
export const createListSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title too long'),
  boardId: z.string().uuid('Invalid board ID'),
  position: z.number().int().min(0),
});

export const updateListSchema = createListSchema.partial().omit({ boardId: true });

// Card validation schemas
export const createCardSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title too long'),
  description: z.string().max(2000, 'Description too long').optional(),
  listId: z.string().uuid('Invalid list ID'),
  position: z.number().int().min(0),
  dueDate: z.date().optional(),
  assigneeIds: z.array(z.string().uuid()).optional(),
  labelIds: z.array(z.string().uuid()).optional(),
});

export const updateCardSchema = createCardSchema.partial().omit({ listId: true });

// Card movement schema
export const moveCardSchema = z.object({
  cardId: z.string().uuid(),
  sourceListId: z.string().uuid(),
  destinationListId: z.string().uuid(),
  destinationIndex: z.number().int().min(0),
});

// Attachment validation schemas
export const attachmentUploadSchema = z.object({
  cardId: z.string().uuid('Invalid card ID'),
  file: z.object({
    name: z.string().min(1, 'Filename required'),
    size: z.number().max(50 * 1024 * 1024, 'File too large (max 50MB)'),
    type: z.string().refine(
      (type) => {
        const allowedTypes = [
          'image/jpeg', 'image/png', 'image/gif', 'image/webp',
          'application/pdf', 'application/msword', 
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          'text/plain', 'text/csv'
        ];
        return allowedTypes.includes(type);
      },
      'File type not allowed'
    ),
  }),
});

// User validation schemas
export const updateUserSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name too long'),
  avatar: z.string().url().optional(),
});

// Authentication schemas
export const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(1, 'Name is required').max(100, 'Name too long'),
});

// AI-related schemas
export const aiSearchSchema = z.object({
  query: z.string().min(1, 'Search query required').max(200, 'Query too long'),
  boardIds: z.array(z.string().uuid()).optional(),
  includeAttachments: z.boolean().default(true),
  limit: z.number().int().min(1).max(50).default(20),
});

export const aiTaggingSchema = z.object({
  cardId: z.string().uuid('Invalid card ID'),
  forceRefresh: z.boolean().default(false),
});

// Export type inference helpers
export type CreateBoardInput = z.infer<typeof createBoardSchema>;
export type UpdateBoardInput = z.infer<typeof updateBoardSchema>;
export type CreateListInput = z.infer<typeof createListSchema>;
export type UpdateListInput = z.infer<typeof updateListSchema>;
export type CreateCardInput = z.infer<typeof createCardSchema>;
export type UpdateCardInput = z.infer<typeof updateCardSchema>;
export type MoveCardInput = z.infer<typeof moveCardSchema>;
export type AttachmentUploadInput = z.infer<typeof attachmentUploadSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type AISearchInput = z.infer<typeof aiSearchSchema>;
export type AITaggingInput = z.infer<typeof aiTaggingSchema>;