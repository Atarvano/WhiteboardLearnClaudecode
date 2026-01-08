import React from 'react';

interface ShortcutHintProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShortcutHint: React.FC<ShortcutHintProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const shortcuts = [
    { category: 'Tools', items: [
      { key: 'V', label: 'Select' },
      { key: 'P', label: 'Pen' },
      { key: 'R', label: 'Rectangle' },
      { key: 'C', label: 'Circle' },
      { key: 'T', label: 'Text' },
    ]},
    { category: 'Edit', items: [
      { key: 'Ctrl+Z', label: 'Undo' },
      { key: 'Ctrl+Y', label: 'Redo' },
      { key: 'Ctrl+C', label: 'Copy' },
      { key: 'Ctrl+V', label: 'Paste' },
      { key: 'Ctrl+D', label: 'Duplicate' },
      { key: 'Del', label: 'Delete' },
    ]},
    { category: 'View', items: [
      { key: 'Ctrl +', label: 'Zoom In' },
      { key: 'Ctrl -', label: 'Zoom Out' },
      { key: 'Ctrl 0', label: 'Reset' },
      { key: '?', label: 'Shortcuts' },
    ]},
  ];

  return (
    <div className="shortcut-overlay" onClick={onClose}>
      <div className="shortcut-modal glass-panel" onClick={e => e.stopPropagation()}>
        <div className="shortcut-header">
          <h3>Keyboard Shortcuts</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <div className="shortcut-grid">
          {shortcuts.map(section => (
            <div key={section.category} className="shortcut-section">
              <h4>{section.category}</h4>
              <div className="shortcut-list">
                {section.items.map(item => (
                  <div key={item.label} className="shortcut-item">
                    <span className="shortcut-label">{item.label}</span>
                    <kbd className="shortcut-key">{item.key}</kbd>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
