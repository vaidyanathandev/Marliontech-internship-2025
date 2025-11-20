'use client';

import { useEffect } from 'react';
import { initializeFirebase } from '@marlion/firebase';
import { ToastProvider, ToastViewport } from '@marlion/ui';

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Initialize Firebase on client side
    initializeFirebase();
  }, []);

  return (
    <ToastProvider>
      {children}
      <ToastViewport />
    </ToastProvider>
  );
}
