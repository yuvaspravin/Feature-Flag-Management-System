import { useState, useCallback } from 'react';

/**
 * useModal Custom Hook
 * Provides helper states and methods to handle modal dialog displays.
 * 
 * @param {boolean} initialOpen - The initial open status
 */
export const useModal = (initialOpen = false) => {
  const [isOpen, setIsOpen] = useState(initialOpen);

  const open = useCallback(() => {
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const toggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return {
    isOpen,
    open,
    close,
    toggle,
  };
};

export default useModal;
