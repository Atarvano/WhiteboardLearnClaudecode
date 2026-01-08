import React from 'react';
import { Text, Transformer } from 'react-konva';
import { TextElement as TextElementType } from '../../types/whiteboard';
import Konva from 'konva';

interface Props {
  element: TextElementType;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onChange: (id: string, updates: Partial<TextElementType>) => void;
}

export const TextElement: React.FC<Props> = ({ element, isSelected, onSelect, onChange }) => {
  const shapeRef = React.useRef<Konva.Text>(null);
  const trRef = React.useRef<Konva.Transformer>(null);

  React.useEffect(() => {
    if (isSelected && trRef.current && shapeRef.current) {
      trRef.current.nodes([shapeRef.current]);
      trRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected]);

  return (
    <React.Fragment>
      <Text
        ref={shapeRef}
        {...element}
        draggable={isSelected}
        onClick={() => onSelect(element.id)}
        onTap={() => onSelect(element.id)}
        onDblClick={() => {
          const newText = prompt('Enter text:', element.text);
          if (newText !== null) {
            onChange(element.id, { text: newText });
          }
        }}
        onDragEnd={(e) => {
          onChange(element.id, {
            x: e.target.x(),
            y: e.target.y(),
          });
        }}
        onTransformEnd={() => {
          const node = shapeRef.current;
          if (!node) return;

          const scaleX = node.scaleX();
          node.scaleX(1);
          node.scaleY(1);

          onChange(element.id, {
            x: node.x(),
            y: node.y(),
            fontSize: Math.max(5, node.fontSize() * scaleX),
            rotation: node.rotation(),
          });
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          enabledAnchors={['top-left', 'top-right', 'bottom-left', 'bottom-right']}
          boundBoxFunc={(_, newBox) => {
            newBox.width = Math.max(30, newBox.width);
            return newBox;
          }}
        />
      )}
    </React.Fragment>
  );
};
