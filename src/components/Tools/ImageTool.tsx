import React from 'react';
import { ToolButton } from '../Toolbar/ToolButton';
import { generateId } from '../../utils/canvas';
import { WhiteboardElement } from '../../types/whiteboard';

interface ImageToolProps {
  onAddImage: (element: WhiteboardElement) => void;
}

export const ImageTool: React.FC<ImageToolProps> = ({ onAddImage }) => {
  const handleImageUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const src = event.target?.result as string;

          // Create an image object to get its dimensions
          const img = new Image();
          img.onload = () => {
            const maxWidth = 400;
            const maxHeight = 400;
            let width = img.width;
            let height = img.height;

            // Scale down if too large
            if (width > maxWidth) {
              height = (maxWidth / width) * height;
              width = maxWidth;
            }
            if (height > maxHeight) {
              width = (maxHeight / height) * width;
              height = maxHeight;
            }

            onAddImage({
              id: generateId(),
              type: 'image',
              x: 50,
              y: 50,
              src,
              width,
              height,
            });
          };
          img.src = src;
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  return (
    <ToolButton
      label="Image"
      active={false}
      onClick={handleImageUpload}
    />
  );
};
