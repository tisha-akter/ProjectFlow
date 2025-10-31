import { Card } from '@/types';

export interface BoardService {
  getBoards(): Promise<any[]>;
  getBoardById(id: string): Promise<any>;
  createBoard(data: any): Promise<any>;
  updateBoard(id: string, data: any): Promise<any>;
  deleteBoard(id: string): Promise<void>;
}

class BoardServiceImpl implements BoardService {
  private baseUrl = '/api/boards';

  async getBoards(): Promise<any[]> {
    const response = await fetch(this.baseUrl);
    if (!response.ok) {
      throw new Error('Failed to fetch boards');
    }
    const result = await response.json();
    return result.data;
  }

  async getBoardById(id: string): Promise<any> {
    const response = await fetch(`${this.baseUrl}/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch board');
    }
    const result = await response.json();
    return result.data;
  }

  async createBoard(data: any): Promise<any> {
    const response = await fetch(this.baseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to create board');
    }

    const result = await response.json();
    return result.data;
  }

  async updateBoard(id: string, data: any): Promise<any> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to update board');
    }

    const result = await response.json();
    return result.data;
  }

  async deleteBoard(id: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete board');
    }
  }
}

export const boardService = new BoardServiceImpl();