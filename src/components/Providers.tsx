"use client";

import { SessionProvider } from "next-auth/react";
import { Toaster } from "react-hot-toast";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1a1a1a',
            color: '#F6F1E2',
            border: '1px solid #FFD587',
            borderRadius: '12px',
            fontFamily: 'Blinker',
          },
          success: {
            iconTheme: {
              primary: '#FFD587',
              secondary: '#1a1a1a',
            },
          },
          error: {
            iconTheme: {
              primary: '#FF4D52',
              secondary: '#1a1a1a',
            },
          },
          loading: {
            iconTheme: {
              primary: '#FFD587',
              secondary: '#1a1a1a',
            },
          },
        }}
      />
    </SessionProvider>
  );
} 