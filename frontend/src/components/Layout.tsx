import { Users, UserPlus } from 'lucide-react';
import { SiCaffeine } from 'react-icons/si';

interface LayoutProps {
  children: React.ReactNode;
  activeView: 'form' | 'list';
  onViewChange: (view: 'form' | 'list') => void;
}

export default function Layout({ children, activeView, onViewChange }: LayoutProps) {
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'mentor-directory'
  );

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-background to-muted/20">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary">
              <Users className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Mentor Directory</h1>
              <p className="text-xs text-muted-foreground">Industry Expert Network</p>
            </div>
          </div>

          <nav className="flex gap-2">
            <button
              onClick={() => onViewChange('form')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                activeView === 'form'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <UserPlus className="h-4 w-4" />
              <span className="hidden sm:inline">Register Mentor</span>
            </button>
            <button
              onClick={() => onViewChange('list')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                activeView === 'list'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">View Mentors</span>
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 container py-8">
        {children}
      </main>

      <footer className="border-t border-border/40 bg-muted/30 py-6">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Mentor Directory. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <SiCaffeine className="h-4 w-4 text-primary" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:text-primary transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
