import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Zap, Activity, History, Menu, Dumbbell } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export function CyberLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  const NavContent = () => (
    <div className="flex flex-col h-full gap-4 p-4">
      <div className="flex items-center gap-3 px-2 mb-4">
        <div className="p-2 border border-primary/50 bg-primary/10 rounded-full">
          <Zap className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-wider text-primary font-display">TITAN-GYM</h1>
          <p className="text-[10px] text-muted-foreground font-mono tracking-widest uppercase">System Online</p>
        </div>
      </div>

      <nav className="flex flex-col gap-2">
        <NavLink href="/" active={location === "/"} icon={<Activity />}>
          Tracker Protocol
        </NavLink>
        <NavLink href="/history" active={location === "/history"} icon={<History />}>
          Data Archive
        </NavLink>
      </nav>

      <div className="mt-auto mb-12 p-4 border border-border bg-card/50 rounded-lg shrink-0">
        <div className="flex items-center gap-3 mb-2">
          <Dumbbell className="w-5 h-5 text-secondary" />
          <span className="text-xs font-bold text-secondary uppercase">System Status</span>
        </div>
        <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-secondary w-[75%] animate-pulse" />
        </div>
        <p className="text-[10px] text-muted-foreground mt-2 font-mono">v2.0.45 // CONNECTED</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground font-mono flex">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r border-border bg-card/30 backdrop-blur-sm fixed h-full z-50">
        <NavContent />
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 w-full z-50 border-b border-border bg-background/80 backdrop-blur-md p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-primary" />
          <span className="font-bold text-lg font-display tracking-wider">TITAN-GYM</span>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/20">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 border-r border-primary/30 bg-background p-0">
            <NavContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 pt-20 md:pt-8 w-full max-w-[1600px] mx-auto">
        {children}
      </main>
    </div>
  );
}

function NavLink({ href, active, icon, children }: { href: string; active: boolean; icon: ReactNode; children: ReactNode }) {
  return (
    <Link href={href}>
      <div className={`
        flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-200 cursor-pointer border border-transparent
        ${active 
          ? "bg-primary/10 text-primary border-primary/30 shadow-[0_0_10px_rgba(57,255,20,0.2)]" 
          : "text-muted-foreground hover:text-foreground hover:bg-white/5"}
      `}>
        <span className={`${active ? "text-primary" : "text-muted-foreground"}`}>{icon}</span>
        <span className="font-bold uppercase tracking-wider text-sm">{children}</span>
      </div>
    </Link>
  );
}
