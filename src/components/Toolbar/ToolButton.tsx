import React from 'react';

interface ToolButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
  icon?: React.ReactNode;
}

export const ToolButton: React.FC<ToolButtonProps> = ({ label, active, onClick, icon }) => {
  const [isHovered, setIsHovered] = React.useState(false);
  const [isPressed, setIsPressed] = React.useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setIsPressed(false); }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      style={{
        padding: '10px 14px',
        backgroundColor: active
          ? 'rgba(0, 122, 255, 0.9)'
          : isPressed
            ? 'rgba(0, 0, 0, 0.08)'
            : isHovered
              ? 'rgba(0, 0, 0, 0.04)'
              : 'rgba(255, 255, 255, 0.6)',
        color: active ? '#fff' : '#1c1c1e',
        border: 'none',
        borderRadius: '12px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        fontSize: '13px',
        fontWeight: 500,
        transition: 'all 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        transform: isPressed ? 'scale(0.96)' : 'scale(1)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        boxShadow: active
          ? '0 2px 8px rgba(0, 122, 255, 0.3)'
          : 'none',
        letterSpacing: '-0.01em',
      }}
      title={label}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
};
