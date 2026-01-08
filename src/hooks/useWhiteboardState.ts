import { useReducer, useCallback } from 'react';
import { WhiteboardState, WhiteboardAction, WhiteboardElement, Tool } from '../types/whiteboard';

const initialState: WhiteboardState = {
  elements: [],
  selectedId: null,
  tool: 'select',
  color: '#000000',
  strokeWidth: 2,
};

function whiteboardReducer(state: WhiteboardState, action: WhiteboardAction): WhiteboardState {
  switch (action.type) {
    case 'ADD_ELEMENT':
      return {
        ...state,
        elements: [...state.elements, action.element],
      };
    case 'UPDATE_ELEMENT':
      return {
        ...state,
        elements: state.elements.map((el) =>
          el.id === action.id ? { ...el, ...action.updates } : el
        ) as WhiteboardElement[],
      };
    case 'DELETE_ELEMENT':
      return {
        ...state,
        elements: state.elements.filter((el) => el.id !== action.id),
        selectedId: state.selectedId === action.id ? null : state.selectedId,
      };
    case 'SET_TOOL':
      return { ...state, tool: action.tool };
    case 'SET_COLOR':
      return { ...state, color: action.color };
    case 'SET_STROKE_WIDTH':
      return { ...state, strokeWidth: action.width };
    case 'SET_SELECTED':
      return { ...state, selectedId: action.id };
    case 'CLEAR_CANVAS':
      return { ...state, elements: [], selectedId: null };
    case 'LOAD_STATE':
      return action.state;
    default:
      return state;
  }
}

export function useWhiteboardState() {
  const [state, dispatch] = useReducer(whiteboardReducer, initialState);

  const addElement = useCallback((element: WhiteboardElement) => {
    dispatch({ type: 'ADD_ELEMENT', element });
  }, []);

  const updateElement = useCallback((id: string, updates: Partial<WhiteboardElement>) => {
    dispatch({ type: 'UPDATE_ELEMENT', id, updates });
  }, []);

  const deleteElement = useCallback((id: string) => {
    dispatch({ type: 'DELETE_ELEMENT', id });
  }, []);

  const setTool = useCallback((tool: Tool) => {
    dispatch({ type: 'SET_TOOL', tool });
  }, []);

  const setColor = useCallback((color: string) => {
    dispatch({ type: 'SET_COLOR', color });
  }, []);

  const setStrokeWidth = useCallback((width: number) => {
    dispatch({ type: 'SET_STROKE_WIDTH', width });
  }, []);

  const setSelectedId = useCallback((id: string | null) => {
    dispatch({ type: 'SET_SELECTED', id });
  }, []);

  const clearCanvas = useCallback(() => {
    dispatch({ type: 'CLEAR_CANVAS' });
  }, []);

  const loadState = useCallback((state: WhiteboardState) => {
    dispatch({ type: 'LOAD_STATE', state });
  }, []);

  return {
    state,
    addElement,
    updateElement,
    deleteElement,
    setTool,
    setColor,
    setStrokeWidth,
    setSelectedId,
    clearCanvas,
    loadState,
  };
}
