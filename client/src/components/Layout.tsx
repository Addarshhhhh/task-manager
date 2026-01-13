import { ReactNode } from "react";
import { useAuth } from "@/hooks/use-auth";
import { LogOut, LayoutGrid, CheckSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";

export function Layout({ children }: { children: ReactNode }) {
  const { logout } = useAuth();
  const [location] = useLocation();

  // Basic check for active state
  const isActive = (path: string) => location === path;

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row font-sans">
      {/* Sidebar / Navigation */}
      <aside className="w-full md:w-64 bg-card border-b md:border-r border-border/50 sticky top-0 z-20 md:h-screen">
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white font-bold">
              <CheckSquare className="w-5 h-5" />
            </div>
            <h1 className="font-display font-bold text-xl tracking-tight">TaskFlow</h1>
          </div>

          <nav className="flex-1 space-y-2">
            <Link href="/">
              <div className={`
                flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200
                ${isActive('/') 
                  ? "bg-primary/10 text-primary font-medium shadow-sm" 
                  : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                }
              `}>
                <LayoutGrid className="w-5 h-5" />
                <span>Dashboard</span>
              </div>
            </Link>
          </nav>

          <div className="mt-auto pt-6 border-t border-border/50">
            <div className="flex items-center gap-3 px-4 mb-4">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-sm font-bold text-muted-foreground">
                U
              </div>
              <div className="text-sm">
                <p className="font-medium text-foreground">User Account</p>
                <p className="text-xs text-muted-foreground">Logged in</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              className="w-full justify-start text-muted-foreground hover:text-destructive border-border/50"
              onClick={logout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 relative overflow-y-auto">
        <div className="absolute inset-0 bg-grid-slate-50 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.05))]" />
        <div className="relative z-10 p-4 md:p-8 lg:p-12 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
