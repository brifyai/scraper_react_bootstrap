import { AuthGuard } from '@/middleware/auth-guard';
import { ReactQueryProvider } from '@/lib/react-query';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';

export function MainLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Configurar página por defecto
    if (typeof window !== 'undefined') {
      document.title = 'AI Web Scraper - Sistema de extracción inteligente';
    }
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <ReactQueryProvider>
          {children}
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'hsl(var(--card))',
                color: 'hsl(var(--card-foreground))',
                border: '1px solid hsl(var(--border))',
              },
              success: {
                iconTheme: {
                  primary: 'hsl(var(--primary))',
                  secondary: 'hsl(var(--primary-foreground))',
                },
              },
              error: {
                iconTheme: {
                  primary: 'hsl(var(--destructive))',
                  secondary: 'hsl(var(--destructive-foreground))',
                },
              },
            }}
          />
        </ReactQueryProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}