import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import {
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

const queryClient = new QueryClient();

function Home() {
  return (
    <main
      className="relative min-h-[100dvh] w-full overflow-hidden flex items-center justify-center px-6"
      style={{
        background:
          'radial-gradient(ellipse 70% 55% at 50% 42%, hsl(213 22% 27%) 0%, hsl(214 24% 18%) 55%, hsl(216 28% 12%) 100%)',
        fontFamily: "'Verdana', Geneva, sans-serif",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(hsl(210 30% 80%) 1px, transparent 1px), linear-gradient(90deg, hsl(210 30% 80%) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 60% 50% at 50% 50%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 60% 50% at 50% 50%, black, transparent)',
        }}
      />
      <div className="relative flex flex-col items-center text-center">
        <motion.img
          src={`${import.meta.env.BASE_URL}adydem-logo.png`}
          alt="Adydem logo"
          data-testid="img-logo"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="h-[30dvh] max-h-72 min-h-36 w-auto drop-shadow-[0_24px_40px_rgba(5,10,20,0.55)]"
        />
        <motion.h1
          data-testid="text-brand"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 tracking-[0.04em] text-[hsl(210_25%_94%)] text-[clamp(3.25rem,13vw,9rem)] font-extralight"
          style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
        >
          Adydem
        </motion.h1>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.35, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 h-px w-16 bg-[hsl(356_78%_52%)]"
        />
        <motion.p
          data-testid="text-coming-soon"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.25 }}
          className="mt-6 uppercase tracking-[0.4em] text-[hsl(212_20%_76%)] text-[clamp(0.8rem,2.2vw,1.1rem)]"
          style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
        >
          Coming Soon...
        </motion.p>
      </div>
    </main>
  );
}

function Router() {
  return (
    // Keep a shared shell (sidebar, navbar) outside the boundary so it
    // survives a page crash.
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
