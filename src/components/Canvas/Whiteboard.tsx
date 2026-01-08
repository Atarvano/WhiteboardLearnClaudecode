import React, { useRef } from 'react';
import { Stage, Layer } from 'react-konva';
import { WhiteboardState, WhiteboardElement } from '../../types/whiteboard';
import { LineElement } from '../Elements/LineElement';
import { RectElement } from '../Elements/RectElement';
import { CircleElement } from '../Elements/CircleElement';
import { TextElement } from '../Elements/TextElement';
import { ImageElement } from '../Elements/ImageElement';
import { useDrawing } from '../../hooks/useDrawing';
import Konva from 'konva';

interface WhiteboardProps {
  state: WhiteboardState;
  addElement: (el: WhiteboardElement) => void;
  updateElement: (id: string, updates: Partial<WhiteboardElement>) => void;
  setSelectedId: (id: string | null) => void;
}

export const Whiteboard: React.FC<WhiteboardProps> = ({
  state,
  addElement,
  updateElement,
  setSelectedId,
}) => {
  const stageRef = useRef<Konva.Stage>(null);

  const { handleMouseDown, handleMouseMove, handleMouseUp } = useDrawing({
    state,
    addElement,
    updateElement,
    setSelectedId,
  });

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8ec 100%)',
        position: 'relative',
      }}
    >
      {/* Subtle grid pattern overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `
            linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px',
          pointerEvents: 'none',
        }}
      />
      <Stage
        width={window.innerWidth}
        height={window.innerHeight}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        ref={stageRef}
      >
        <Layer>
          {state.elements.map((el) => {
            const isSelected = el.id === state.selectedId;
            if (el.type === 'pen') {
              return (
                <LineElement
                  key={el.id}
                  element={el}
                  isSelected={isSelected}
                  onSelect={setSelectedId}
                  onDragEnd={(id, x, y) => updateElement(id, { x, y })}
                />
              );
            }
            if (el.type === 'rect') {
              return (
                <RectElement
                  key={el.id}
                  element={el}
                  isSelected={isSelected}
                  onSelect={setSelectedId}
                  onChange={updateElement}
                />
              );
            }
            if (el.type === 'circle') {
              return (
                <CircleElement
                  key={el.id}
                  element={el}
                  isSelected={isSelected}
                  onSelect={setSelectedId}
                  onChange={updateElement}
                />
              );
            }
            if (el.type === 'text') {
              return (
                <TextElement
                  key={el.id}
                  element={el}
                  isSelected={isSelected}
                  onSelect={setSelectedId}
                  onChange={updateElement}
                />
              );
            }
            if (el.type === 'image') {
              return (
                <ImageElement
                  key={el.id}
                  element={el}
                  isSelected={isSelected}
                  onSelect={setSelectedId}
                  onChange={updateElement}
                />
              );
            }
            return null;
          })}
        </Layer>
      </Stage>
    </div>
  );
};
