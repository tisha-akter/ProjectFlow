export interface AIService {
  searchCards(query: string, options?: SearchOptions): Promise<SearchResult[]>;
  generateTags(cardId: string): Promise<string[]>;
  categorizeCard(cardContent: string): Promise<string>;
  extractTextFromFile(file: File): Promise<string>;
}

export interface SearchOptions {
  boardIds?: string[];
  includeAttachments?: boolean;
  limit?: number;
}

export interface SearchResult {
  id: string;
  type: 'card' | 'attachment';
  title: string;
  content: string;
  relevanceScore: number;
  boardId: string;
  cardId: string;
}

class AIServiceImpl implements AIService {
  private baseUrl = '/api/ai';

  async searchCards(query: string, options: SearchOptions = {}): Promise<SearchResult[]> {
    const params = new URLSearchParams({
      query,
      includeAttachments: String(options.includeAttachments ?? true),
      limit: String(options.limit ?? 20),
    });

    if (options.boardIds?.length) {
      options.boardIds.forEach(id => params.append('boardIds', id));
    }

    const response = await fetch(`${this.baseUrl}/search?${params}`);
    if (!response.ok) {
      throw new Error('Search request failed');
    }

    const result = await response.json();
    return result.data;
  }

  async generateTags(cardId: string): Promise<string[]> {
    const response = await fetch(`${this.baseUrl}/tags`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ cardId }),
    });

    if (!response.ok) {
      throw new Error('Tag generation failed');
    }

    const result = await response.json();
    return result.data;
  }

  async categorizeCard(cardContent: string): Promise<string> {
    const response = await fetch(`${this.baseUrl}/categorize`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ content: cardContent }),
    });

    if (!response.ok) {
      throw new Error('Categorization failed');
    }

    const result = await response.json();
    return result.data.category;
  }

  async extractTextFromFile(file: File): Promise<string> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${this.baseUrl}/extract-text`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Text extraction failed');
    }

    const result = await response.json();
    return result.data.text;
  }
}

export const aiService = new AIServiceImpl();