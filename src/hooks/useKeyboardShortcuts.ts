import { useEffect } from 'react';
import { Tool } from '../types/whiteboard';

interface UseKeyboardShortcutsProps {
  onUndo: () => void;
  onRedo: () => void;
  onDelete: () => void;
  onCopy: () => void;
  onPaste: () => void;
  onDuplicate: () => void;
  onSelectAll: () => void;
  onSetTool: (tool: Tool) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  onEscape: () => void;
}

export const useKeyboardShortcuts = ({
  onUndo,
  onRedo,
  onDelete,
  onCopy,
  onPaste,
  onDuplicate,
  onSelectAll,
  onSetTool,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  onEscape,
}: UseKeyboardShortcutsProps) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if typing in an input or textarea
      if (
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement
      ) {
        return;
      }

      const isCtrlOrCmd = e.ctrlKey || e.metaKey;

      // Tools
      if (!isCtrlOrCmd) {
        switch (e.key.toLowerCase()) {
          case 'v':
            onSetTool('select');
            break;
          case 'p':
            onSetTool('pen');
            break;
          case 'r':
            onSetTool('rect');
            break;
          case 'c':
            onSetTool('circle');
            break;
          case 't':
            onSetTool('text');
            break;
          case 'h':
            // Hand tool not implemented in types yet, treat as select for now or add if needed
            // onSetTool('hand');
            break;
          case 'delete':
          case 'backspace':
            onDelete();
            break;
          case 'escape':
            onEscape();
            break;
        }
      }

      // Shortcuts with Ctrl/Cmd
      if (isCtrlOrCmd) {
        switch (e.key.toLowerCase()) {
          case 'z':
            if (e.shiftKey) {
              e.preventDefault();
              onRedo();
            } else {
              e.preventDefault();
              onUndo();
            }
            break;
          case 'y':
            e.preventDefault();
            onRedo();
            break;
          case 'c':
            e.preventDefault();
            onCopy();
            break;
          case 'v':
            e.preventDefault();
            onPaste();
            break;
          case 'd':
            e.preventDefault();
            onDuplicate();
            break;
          case 'a':
            e.preventDefault();
            onSelectAll();
            break;
          case '=':
          case '+':
            e.preventDefault();
            onZoomIn();
            break;
          case '-':
            e.preventDefault();
            onZoomOut();
            break;
          case '0':
            e.preventDefault();
            onResetZoom();
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    onUndo,
    onRedo,
    onDelete,
    onCopy,
    onPaste,
    onDuplicate,
    onSelectAll,
    onSetTool,
    onZoomIn,
    onZoomOut,
    onResetZoom,
    onEscape,
  ]);
};
