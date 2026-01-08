import { useEffect, useState, useCallback } from 'react';
import { useWhiteboardState } from './hooks/useWhiteboardState';
import { useStorage } from './hooks/useStorage';
import { Whiteboard } from './components/Canvas/Whiteboard';
import { Toolbar } from './components/Toolbar/Toolbar';
import { generateId } from './utils/canvas';

function App() {
  const {
    state,
    addElement,
    updateElement,
    deleteElement,
    setTool,
    setColor,
    setStrokeWidth,
    setSelectedId,
    clearCanvas,
    loadState,
  } = useWhiteboardState();

  const [isDragging, setIsDragging] = useState(false);

  // Handle auto-save and initial load
  useStorage(state, loadState);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && state.selectedId) {
        // Don't delete if we are in a prompt or focused on an input
        if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
          return;
        }
        deleteElement(state.selectedId);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.selectedId, deleteElement]);

  // Handle file drop to add image
  const handleFileDrop = useCallback((file: File, clientX?: number, clientY?: number) => {
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const src = event.target?.result as string;

      const img = new Image();
      img.onload = () => {
        const maxWidth = 400;
        const maxHeight = 400;
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = (maxWidth / width) * height;
          width = maxWidth;
        }
        if (height > maxHeight) {
          width = (maxHeight / height) * width;
          height = maxHeight;
        }

        // Position at drop location or center of viewport
        const x = clientX ? clientX - width / 2 : window.innerWidth / 2 - width / 2;
        const y = clientY ? clientY - height / 2 : window.innerHeight / 2 - height / 2;

        addElement({
          id: generateId(),
          type: 'image',
          x: Math.max(0, x),
          y: Math.max(0, y),
          src,
          width,
          height,
        });
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  }, [addElement]);

  // Drag and drop handlers
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Only set isDragging to false if we're leaving the main container
    if (e.currentTarget === e.target) {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find(file => file.type.startsWith('image/'));

    if (imageFile) {
      handleFileDrop(imageFile, e.clientX, e.clientY);
    }
  }, [handleFileDrop]);

  return (
    <div
      style={{ position: 'relative', width: '100vw', height: '100vh' }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Drag overlay */}
      {isDragging && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 122, 255, 0.08)',
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              padding: '32px 48px',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderRadius: '24px',
              boxShadow: '0 8px 40px rgba(0, 0, 0, 0.12)',
              border: '2px dashed #007aff',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                backgroundColor: 'rgba(0, 122, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '32px',
              }}
            >
              🖼️
            </div>
            <div
              style={{
                fontSize: '18px',
                fontWeight: 600,
                color: '#1c1c1e',
                letterSpacing: '-0.02em',
              }}
            >
              Drop image here
            </div>
            <div
              style={{
                fontSize: '14px',
                color: '#8e8e93',
              }}
            >
              Release to add to canvas
            </div>
          </div>
        </div>
      )}

      <Toolbar
        currentTool={state.tool}
        setTool={setTool}
        currentColor={state.color}
        setColor={setColor}
        currentStrokeWidth={state.strokeWidth}
        setStrokeWidth={setStrokeWidth}
        onClear={clearCanvas}
        onAddImage={addElement}
      />
      <Whiteboard
        state={state}
        addElement={addElement}
        updateElement={updateElement}
        setSelectedId={setSelectedId}
      />
    </div>
  );
}

export default App;
