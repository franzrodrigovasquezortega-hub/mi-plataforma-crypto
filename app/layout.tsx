'use client'; // Esto es obligatorio para usar QueryClientProvider

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './globals.css';
import { useState } from 'react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Creamos el cliente una sola vez para toda la app
  const [queryClient] = useState(() => new QueryClient());

  return (
    <html lang="es">
      <body className="bg-gray-950 text-white">
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      </body>
    </html>
  );
}