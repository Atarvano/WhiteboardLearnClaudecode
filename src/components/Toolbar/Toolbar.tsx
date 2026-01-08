import React from 'react';
import { ToolButton } from './ToolButton';
import { ColorPicker } from './ColorPicker';
import { StrokeWidthSlider } from './StrokeWidthSlider';
import { ClearButton } from '../Controls/ClearButton';
import { ImageTool } from '../Tools/ImageTool';
import { Tool, WhiteboardElement } from '../../types/whiteboard';

interface ToolbarProps {
  currentTool: Tool;
  setTool: (tool: Tool) => void;
  currentColor: string;
  setColor: (color: string) => void;
  currentStrokeWidth: number;
  setStrokeWidth: (width: number) => void;
  onClear: () => void;
  onAddImage: (element: WhiteboardElement) => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  currentTool,
  setTool,
  currentColor,
  setColor,
  currentStrokeWidth,
  setStrokeWidth,
  onClear,
  onAddImage,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        zIndex: 100,
        backgroundColor: 'rgba(255, 255, 255, 0.72)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        padding: '16px',
        borderRadius: '20px',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05)',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        width: '200px',
        border: '1px solid rgba(255, 255, 255, 0.3)',
      }}
    >
      {/* Section Header */}
      <div style={{
        fontSize: '11px',
        fontWeight: 600,
        color: '#8e8e93',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        marginBottom: '-4px',
      }}>
        Tools
      </div>

      {/* Tool Buttons Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
        <ToolButton
          label="Select"
          active={currentTool === 'select'}
          onClick={() => setTool('select')}
        />
        <ToolButton
          label="Pen"
          active={currentTool === 'pen'}
          onClick={() => setTool('pen')}
        />
        <ToolButton
          label="Rect"
          active={currentTool === 'rect'}
          onClick={() => setTool('rect')}
        />
        <ToolButton
          label="Circle"
          active={currentTool === 'circle'}
          onClick={() => setTool('circle')}
        />
        <ToolButton
          label="Text"
          active={currentTool === 'text'}
          onClick={() => setTool('text')}
        />
        <ImageTool onAddImage={onAddImage} />
      </div>

      {/* Divider */}
      <div style={{
        height: '1px',
        background: 'linear-gradient(to right, transparent, rgba(0, 0, 0, 0.08), transparent)',
        margin: '4px 0',
      }} />

      {/* Color Section */}
      <div style={{
        fontSize: '11px',
        fontWeight: 600,
        color: '#8e8e93',
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        marginBottom: '-4px',
      }}>
        Color
      </div>
      <ColorPicker color={currentColor} onChange={setColor} />

      {/* Divider */}
      <div style={{
        height: '1px',
        background: 'linear-gradient(to right, transparent, rgba(0, 0, 0, 0.08), transparent)',
        margin: '4px 0',
      }} />

      {/* Stroke Section */}
      <StrokeWidthSlider width={currentStrokeWidth} onChange={setStrokeWidth} />

      {/* Divider */}
      <div style={{
        height: '1px',
        background: 'linear-gradient(to right, transparent, rgba(0, 0, 0, 0.08), transparent)',
        margin: '4px 0',
      }} />

      {/* Clear Button */}
      <ClearButton onClear={onClear} />
    </div>
  );
};
