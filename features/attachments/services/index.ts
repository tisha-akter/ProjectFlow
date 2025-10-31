export interface AttachmentService {
  uploadFile(cardId: string, file: File): Promise<UploadResult>;
  getAttachments(cardId: string): Promise<Attachment[]>;
  deleteAttachment(attachmentId: string): Promise<void>;
  generatePreview(attachmentId: string): Promise<string>;
}

export interface UploadResult {
  id: string;
  url: string;
  name: string;
  size: number;
  mimeType: string;
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  size: number;
  mimeType: string;
  cardId: string;
  uploadedAt: Date;
  previewUrl?: string;
}

class AttachmentServiceImpl implements AttachmentService {
  private baseUrl = '/api/attachments';

  async uploadFile(cardId: string, file: File): Promise<UploadResult> {
    // Validate file before upload
    this.validateFile(file);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('cardId', cardId);

    const response = await fetch(`${this.baseUrl}/upload`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('File upload failed');
    }

    const result = await response.json();
    return result.data;
  }

  async getAttachments(cardId: string): Promise<Attachment[]> {
    const response = await fetch(`${this.baseUrl}?cardId=${cardId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch attachments');
    }

    const result = await response.json();
    return result.data;
  }

  async deleteAttachment(attachmentId: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/${attachmentId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete attachment');
    }
  }

  async generatePreview(attachmentId: string): Promise<string> {
    const response = await fetch(`${this.baseUrl}/${attachmentId}/preview`);
    if (!response.ok) {
      throw new Error('Failed to generate preview');
    }

    const result = await response.json();
    return result.data.previewUrl;
  }

  private validateFile(file: File): void {
    const maxSize = 50 * 1024 * 1024; // 50MB
    const allowedTypes = [
      'image/jpeg', 'image/png', 'image/gif', 'image/webp',
      'application/pdf', 'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain', 'text/csv'
    ];

    if (file.size > maxSize) {
      throw new Error('File size exceeds 50MB limit');
    }

    if (!allowedTypes.includes(file.type)) {
      throw new Error('File type not allowed');
    }
  }
}

export const attachmentService = new AttachmentServiceImpl();