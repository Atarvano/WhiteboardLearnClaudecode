import { useEffect, useState, useCallback, useRef } from 'react';
import { useWhiteboardState } from './hooks/useWhiteboardState';
import { useStorage } from './hooks/useStorage';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { Whiteboard } from './components/Canvas/Whiteboard';
import { Toolbar } from './components/Toolbar/Toolbar';
import { ToastNotification } from './components/UI/ToastNotification';
import { ShortcutHint } from './components/UI/ShortcutHint';
import { generateId } from './utils/canvas';
import { WhiteboardElement } from './types/whiteboard';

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
    undo,
    redo,
    canUndo,
    canRedo,
  } = useWhiteboardState();

  const [isDragging, setIsDragging] = useState(false);
  const [toast, setToast] = useState<{ message: string; type?: 'info' | 'success' | 'error' } | null>(null);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const clipboardRef = useRef<WhiteboardElement | null>(null);

  // Handle auto-save and initial load
  useStorage(state, loadState);

  const showToast = useCallback((message: string, type: 'info' | 'success' | 'error' = 'info') => {
    setToast({ message, type });
  }, []);

  // Shortcut Handlers
  const handleUndo = useCallback(() => {
    if (canUndo) {
      undo();
      showToast('Undo', 'info');
    }
  }, [canUndo, undo, showToast]);

  const handleRedo = useCallback(() => {
    if (canRedo) {
      redo();
      showToast('Redo', 'info');
    }
  }, [canRedo, redo, showToast]);

  const handleDelete = useCallback(() => {
    if (state.selectedId) {
      deleteElement(state.selectedId);
      showToast('Deleted', 'info');
    }
  }, [state.selectedId, deleteElement, showToast]);

  const handleCopy = useCallback(() => {
    if (state.selectedId) {
      const element = state.elements.find(el => el.id === state.selectedId);
      if (element) {
        clipboardRef.current = element;
        showToast('Copied to clipboard', 'success');
      }
    }
  }, [state.selectedId, state.elements, showToast]);

  const handlePaste = useCallback(() => {
    if (clipboardRef.current) {
      const newElement = {
        ...clipboardRef.current,
        id: generateId(),
        x: clipboardRef.current.x + 20,
        y: clipboardRef.current.y + 20,
      };
      addElement(newElement);
      setSelectedId(newElement.id);
      // Update clipboard ref to allow multiple pastes cascading
      clipboardRef.current = newElement;
      showToast('Pasted', 'success');
    }
  }, [addElement, setSelectedId, showToast]);

  const handleDuplicate = useCallback(() => {
    if (state.selectedId) {
      const element = state.elements.find(el => el.id === state.selectedId);
      if (element) {
        const newElement = {
          ...element,
          id: generateId(),
          x: element.x + 20,
          y: element.y + 20,
        };
        addElement(newElement);
        setSelectedId(newElement.id);
        showToast('Duplicated', 'success');
      }
    }
  }, [state.selectedId, state.elements, addElement, setSelectedId, showToast]);

  const handleSelectAll = useCallback(() => {
    // We don't have multi-select yet, so just select the last element for now
    // or maybe we implement multi-select later.
    // For now, let's select the last added element if any
    if (state.elements.length > 0) {
      setSelectedId(state.elements[state.elements.length - 1].id);
      showToast('Selected last element', 'info');
    }
  }, [state.elements, setSelectedId, showToast]);

  // Keyboard Shortcuts Hook
  useKeyboardShortcuts({
    onUndo: handleUndo,
    onRedo: handleRedo,
    onDelete: handleDelete,
    onCopy: handleCopy,
    onPaste: handlePaste,
    onDuplicate: handleDuplicate,
    onSelectAll: handleSelectAll,
    onSetTool: (tool) => {
      setTool(tool);
      showToast(`Tool: ${tool.charAt(0).toUpperCase() + tool.slice(1)}`, 'info');
    },
    onZoomIn: () => showToast('Zoom In (Coming Soon)', 'info'),
    onZoomOut: () => showToast('Zoom Out (Coming Soon)', 'info'),
    onResetZoom: () => showToast('Reset Zoom (Coming Soon)', 'info'),
    onEscape: () => {
      setSelectedId(null);
      setTool('select');
    },
  });

  // Toggle shortcuts with ? key
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === '?' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        setShowShortcuts(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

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
      className="app-container"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Drag overlay */}
      {isDragging && (
        <div className="drag-overlay">
          <div className="drag-content">
            <div className="drag-icon-wrapper">
              🖼️
            </div>
            <div className="drag-title">
              Drop image here
            </div>
            <div className="drag-subtitle">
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

      <ShortcutHint
        isOpen={showShortcuts}
        onClose={() => setShowShortcuts(false)}
      />

      {toast && (
        <ToastNotification
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default App;
