'use client';

import { useEffect, useRef } from 'react';

/**
 * Closes an open mobile menu, filter sheet, or modal dialog on Escape
 * and intercepts one Browser Back action while open instead of navigating away.
 */
export function useBackToClose(isOpen: boolean, onClose: () => void, key = 'overlay') {
  const pushedRef = useRef(false);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) {
      if (pushedRef.current && typeof window !== 'undefined') {
        const state = window.history.state as { __mmOverlay?: string } | null;
        if (state?.__mmOverlay === key) {
          pushedRef.current = false;
          // A close button can run after a router.replace() (for example, when
          // applying a filter). Going back here would undo that navigation.
          // Remove only our marker; a real browser Back still pops this entry
          // and is handled by the popstate listener below.
          const nextState = { ...state };
          delete nextState.__mmOverlay;
          window.history.replaceState(nextState, '', window.location.href);
        } else {
          pushedRef.current = false;
        }
      }
      return;
    }

    if (typeof window === 'undefined') return;

    const currentState = (window.history.state as Record<string, unknown> | null) ?? {};
    if (currentState.__mmOverlay !== key) {
      window.history.pushState({ ...currentState, __mmOverlay: key }, '');
      pushedRef.current = true;
    }

    const handlePopState = () => {
      if (pushedRef.current) {
        pushedRef.current = false;
        onCloseRef.current();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, key]);
}
