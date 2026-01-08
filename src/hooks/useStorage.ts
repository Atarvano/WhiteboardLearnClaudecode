import { useEffect } from 'react';
import { WhiteboardState } from '../types/whiteboard';
import { saveToStorage, loadFromStorage } from '../utils/storage';

export function useStorage(
  state: WhiteboardState,
  loadState: (state: WhiteboardState) => void
) {
  // Load initial state
  useEffect(() => {
    const savedState = loadFromStorage();
    if (savedState) {
      loadState(savedState);
    }
  }, [loadState]);

  // Save state on changes
  useEffect(() => {
    if (state.elements.length > 0 || state.selectedId !== null) {
      saveToStorage(state);
    }
  }, [state]);
}
