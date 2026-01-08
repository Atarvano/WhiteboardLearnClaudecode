import { useState, useCallback } from 'react';
import { WhiteboardElement, WhiteboardState } from '../types/whiteboard';
import { generateId } from '../utils/canvas';
import Konva from 'konva';

interface UseDrawingProps {
  state: WhiteboardState;
  addElement: (el: WhiteboardElement) => void;
  updateElement: (id: string, updates: Partial<WhiteboardElement>) => void;
  setSelectedId: (id: string | null) => void;
}

export function useDrawing({
  state,
  addElement,
  updateElement,
  setSelectedId,
}: UseDrawingProps) {
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentElementId, setCurrentElementId] = useState<string | null>(null);

  const handleMouseDown = useCallback((e: Konva.KonvaEventObject<MouseEvent>) => {
    if (state.tool === 'select') {
      if (e.target === e.target.getStage()) {
        setSelectedId(null);
      }
      return;
    }

    const pos = e.target.getStage()?.getPointerPosition();
    if (!pos) return;

    setIsDrawing(true);
    const id = generateId();
    setCurrentElementId(id);

    let newElement: WhiteboardElement | null = null;

    if (state.tool === 'pen') {
      newElement = {
        id,
        type: 'pen',
        x: 0,
        y: 0,
        points: [pos.x, pos.y],
        stroke: state.color,
        strokeWidth: state.strokeWidth,
      };
    } else if (state.tool === 'rect') {
      newElement = {
        id,
        type: 'rect',
        x: pos.x,
        y: pos.y,
        width: 0,
        height: 0,
        fill: 'transparent',
        stroke: state.color,
        strokeWidth: state.strokeWidth,
      };
    } else if (state.tool === 'circle') {
      newElement = {
        id,
        type: 'circle',
        x: pos.x,
        y: pos.y,
        radius: 0,
        fill: 'transparent',
        stroke: state.color,
        strokeWidth: state.strokeWidth,
      };
    } else if (state.tool === 'text') {
      newElement = {
        id,
        type: 'text',
        x: pos.x,
        y: pos.y,
        text: 'New Text',
        fontSize: 20,
        fill: state.color,
      };
      setIsDrawing(false);
    }

    if (newElement) {
      addElement(newElement);
      if (state.tool !== 'text') {
        setSelectedId(id);
      }
    }
  }, [state.tool, state.color, state.strokeWidth, addElement, setSelectedId]);

  const handleMouseMove = useCallback((e: Konva.KonvaEventObject<MouseEvent>) => {
    if (!isDrawing || !currentElementId || state.tool === 'select') return;

    const pos = e.target.getStage()?.getPointerPosition();
    if (!pos) return;

    const currentEl = state.elements.find(el => el.id === currentElementId);
    if (!currentEl) return;

    if (state.tool === 'pen' && currentEl.type === 'pen') {
      updateElement(currentElementId, {
        points: [...currentEl.points, pos.x, pos.y],
      });
    } else if (state.tool === 'rect' && currentEl.type === 'rect') {
      updateElement(currentElementId, {
        width: pos.x - currentEl.x,
        height: pos.y - currentEl.y,
      });
    } else if (state.tool === 'circle' && currentEl.type === 'circle') {
      const dx = pos.x - currentEl.x;
      const dy = pos.y - currentEl.y;
      const radius = Math.sqrt(dx * dx + dy * dy);
      updateElement(currentElementId, { radius });
    }
  }, [isDrawing, currentElementId, state.tool, state.elements, updateElement]);

  const handleMouseUp = useCallback(() => {
    setIsDrawing(false);
    setCurrentElementId(null);
  }, []);

  return {
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
  };
}
