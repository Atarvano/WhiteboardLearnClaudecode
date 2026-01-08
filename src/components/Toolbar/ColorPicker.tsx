import React from 'react';

interface ColorPickerProps {
  color: string;
  onChange: (color: string) => void;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({ color, onChange }) => {
  const colors = [
    '#1c1c1e', '#ff3b30', '#34c759', '#007aff',
    '#ffcc00', '#af52de', '#5ac8fa', '#ffffff',
    '#ff9500', '#5856d6', '#ff2d55', '#8e8e93'
  ];

  const [hoveredColor, setHoveredColor] = React.useState<string | null>(null);

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(6, 1fr)',
      gap: '6px',
      padding: '4px'
    }}>
      {colors.map((c) => (
        <div
          key={c}
          onClick={() => onChange(c)}
          onMouseEnter={() => setHoveredColor(c)}
          onMouseLeave={() => setHoveredColor(null)}
          style={{
            width: '24px',
            height: '24px',
            backgroundColor: c,
            border: color === c
              ? '2.5px solid #007aff'
              : c === '#ffffff'
                ? '1px solid rgba(0, 0, 0, 0.1)'
                : 'none',
            borderRadius: '50%',
            cursor: 'pointer',
            transition: 'all 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            transform: hoveredColor === c ? 'scale(1.15)' : color === c ? 'scale(1.1)' : 'scale(1)',
            boxShadow: color === c
              ? '0 2px 8px rgba(0, 122, 255, 0.4)'
              : hoveredColor === c
                ? '0 2px 6px rgba(0, 0, 0, 0.15)'
                : '0 1px 3px rgba(0, 0, 0, 0.1)',
          }}
        />
      ))}
      <div style={{ position: 'relative' }}>
        <input
          type="color"
          value={color}
          onChange={(e) => onChange(e.target.value)}
          style={{
            width: '24px',
            height: '24px',
            padding: 0,
            border: 'none',
            cursor: 'pointer',
            borderRadius: '50%',
            overflow: 'hidden',
            background: 'conic-gradient(red, yellow, lime, aqua, blue, magenta, red)',
          }}
        />
      </div>
    </div>
  );
};
