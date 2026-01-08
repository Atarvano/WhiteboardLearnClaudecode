import { WhiteboardState } from '../types/whiteboard';

const STORAGE_KEY = 'whiteboard_state';

export const saveToStorage = (state: WhiteboardState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save state to localStorage:', error);
  }
};

export const loadFromStorage = (): WhiteboardState | null => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    console.error('Failed to load state from localStorage:', error);
    return null;
  }
};

export const clearStorage = () => {
  localStorage.removeItem(STORAGE_KEY);
};
