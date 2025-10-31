'use client';

import { useState, useEffect } from 'react';
import { boardService } from '../services';
import { Board } from '@/types';

export function useBoards() {
  const [boards, setBoards] = useState<Board[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadBoards();
  }, []);

  const loadBoards = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await boardService.getBoards();
      setBoards(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load boards');
    } finally {
      setLoading(false);
    }
  };

  const createBoard = async (boardData: Partial<Board>) => {
    try {
      const newBoard = await boardService.createBoard(boardData);
      setBoards(prev => [...prev, newBoard]);
      return newBoard;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to create board');
    }
  };

  const updateBoard = async (id: string, boardData: Partial<Board>) => {
    try {
      const updatedBoard = await boardService.updateBoard(id, boardData);
      setBoards(prev => prev.map(board => 
        board.id === id ? updatedBoard : board
      ));
      return updatedBoard;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to update board');
    }
  };

  const deleteBoard = async (id: string) => {
    try {
      await boardService.deleteBoard(id);
      setBoards(prev => prev.filter(board => board.id !== id));
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Failed to delete board');
    }
  };

  return {
    boards,
    loading,
    error,
    loadBoards,
    createBoard,
    updateBoard,
    deleteBoard,
  };
}

export function useBoard(id: string) {
  const [board, setBoard] = useState<Board | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadBoard();
  }, [id]);

  const loadBoard = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await boardService.getBoardById(id);
      setBoard(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load board');
    } finally {
      setLoading(false);
    }
  };

  return {
    board,
    loading,
    error,
    reload: loadBoard,
  };
}