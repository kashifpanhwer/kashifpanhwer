import React, { useEffect } from 'react';

export const ProtectionGuard: React.FC = () => {
  useEffect(() => {
    // 1. Disable Right Click Context Menu (Silently, no popup)
    const handleContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Allow context menu only inside editable inputs or textareas
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      return false;
    };

    // 2. Disable DevTools & Inspection Keyboard Shortcuts (Silently, no popup)
    const handleKeyDown = (e: KeyboardEvent) => {
      const isCtrlOrCmd = e.ctrlKey || e.metaKey;
      const key = e.key.toLowerCase();
      const target = e.target as HTMLElement;
      const isInput =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable;

      // F12 key
      if (e.key === 'F12') {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl+Shift+I / Cmd+Opt+I (Inspect element)
      if (isCtrlOrCmd && e.shiftKey && (key === 'i' || key === 'I')) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl+Shift+J / Cmd+Opt+J (Console)
      if (isCtrlOrCmd && e.shiftKey && (key === 'j' || key === 'J')) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl+Shift+C / Cmd+Opt+C (Element Inspector)
      if (isCtrlOrCmd && e.shiftKey && (key === 'c' || key === 'C')) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl+Shift+K (Firefox console)
      if (isCtrlOrCmd && e.shiftKey && (key === 'k' || key === 'K')) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl+U / Cmd+Opt+U (View Page Source)
      if (isCtrlOrCmd && (key === 'u' || key === 'U')) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl+S / Cmd+S (Save Page)
      if (isCtrlOrCmd && (key === 's' || key === 'S')) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Ctrl+P / Cmd+P (Print / Save as PDF)
      if (isCtrlOrCmd && (key === 'p' || key === 'P')) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Block Ctrl+A / Cmd+A outside inputs (Select All text)
      if (isCtrlOrCmd && (key === 'a' || key === 'A') && !isInput) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }

      // Block Ctrl+C / Cmd+C outside inputs (Copy)
      if (isCtrlOrCmd && (key === 'c' || key === 'C') && !isInput) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    };

    // 3. Disable Dragging of Images / Elements
    const handleDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'IMG' || !target.isContentEditable) {
        e.preventDefault();
        return false;
      }
    };

    // 4. Disable Copy & Cut Events outside Inputs
    const handleCopyCut = (e: ClipboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return;
      }
      e.preventDefault();
      return false;
    };

    // Attach Event Listeners
    document.addEventListener('contextmenu', handleContextMenu, true);
    document.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('dragstart', handleDragStart, true);
    document.addEventListener('copy', handleCopyCut, true);
    document.addEventListener('cut', handleCopyCut, true);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu, true);
      document.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('dragstart', handleDragStart, true);
      document.removeEventListener('copy', handleCopyCut, true);
      document.removeEventListener('cut', handleCopyCut, true);
    };
  }, []);

  return null; // Silent protection with no popups
};
