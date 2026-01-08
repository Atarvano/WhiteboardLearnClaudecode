import React from 'react';

interface ClearButtonProps {
  onClear: () => void;
}

export const ClearButton: React.FC<ClearButtonProps> = ({ onClear }) => {
  const [isHovered, setIsHovered] = React.useState(false);
  const [isPressed, setIsPressed] = React.useState(false);

  const handleClick = () => {
    if (window.confirm('Are you sure you want to clear the entire canvas?')) {
      onClear();
    }
  };

  return (
    <button
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setIsPressed(false); }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      style={{
        padding: '12px 16px',
        backgroundColor: isPressed
          ? 'rgba(255, 59, 48, 0.9)'
          : isHovered
            ? 'rgba(255, 59, 48, 0.85)'
            : 'rgba(255, 59, 48, 0.8)',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        cursor: 'pointer',
        fontSize: '13px',
        fontWeight: 600,
        width: '100%',
        marginTop: '4px',
        transition: 'all 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        transform: isPressed ? 'scale(0.97)' : 'scale(1)',
        boxShadow: '0 2px 8px rgba(255, 59, 48, 0.3)',
        letterSpacing: '-0.01em',
      }}
    >
      Clear Canvas
    </button>
  );
};
