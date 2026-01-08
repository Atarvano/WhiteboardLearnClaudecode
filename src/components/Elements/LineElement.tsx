import React from 'react';
import { Line } from 'react-konva';
import { LineElement as LineElementType } from '../../types/whiteboard';

interface Props {
  element: LineElementType;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onDragEnd: (id: string, x: number, y: number) => void;
}

export const LineElement: React.FC<Props> = ({ element, isSelected, onSelect, onDragEnd }) => {
  return (
    <Line
      key={element.id}
      points={element.points}
      stroke={element.stroke}
      strokeWidth={element.strokeWidth}
      tension={0.5}
      lineCap="round"
      lineJoin="round"
      draggable={isSelected}
      onClick={() => onSelect(element.id)}
      onTap={() => onSelect(element.id)}
      onDragEnd={(e) => {
        onDragEnd(element.id, e.target.x(), e.target.y());
      }}
    />
  );
};
