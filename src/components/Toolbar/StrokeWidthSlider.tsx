import React from 'react';

interface StrokeWidthSliderProps {
  width: number;
  onChange: (width: number) => void;
}

export const StrokeWidthSlider: React.FC<StrokeWidthSliderProps> = ({ width, onChange }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      padding: '4px 0'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <label style={{
          fontSize: '13px',
          fontWeight: 500,
          color: '#1c1c1e',
          letterSpacing: '-0.01em',
        }}>
          Stroke
        </label>
        <span style={{
          fontSize: '13px',
          fontWeight: 600,
          color: '#007aff',
          backgroundColor: 'rgba(0, 122, 255, 0.1)',
          padding: '2px 8px',
          borderRadius: '6px',
        }}>
          {width}px
        </span>
      </div>
      <input
        type="range"
        min="1"
        max="20"
        value={width}
        onChange={(e) => onChange(parseInt(e.target.value))}
        style={{
          width: '100%',
          height: '4px',
          cursor: 'pointer',
          appearance: 'none',
          WebkitAppearance: 'none',
          background: `linear-gradient(to right, #007aff 0%, #007aff ${(width - 1) / 19 * 100}%, #e5e5ea ${(width - 1) / 19 * 100}%, #e5e5ea 100%)`,
          borderRadius: '2px',
          outline: 'none',
        }}
      />
      <style>{`
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          background: #fff;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
          border: none;
          transition: transform 0.15s ease;
        }
        input[type="range"]::-webkit-slider-thumb:hover {
          transform: scale(1.1);
        }
        input[type="range"]::-webkit-slider-thumb:active {
          transform: scale(0.95);
        }
        input[type="range"]::-moz-range-thumb {
          width: 20px;
          height: 20px;
          background: #fff;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
          border: none;
        }
      `}</style>
    </div>
  );
};
