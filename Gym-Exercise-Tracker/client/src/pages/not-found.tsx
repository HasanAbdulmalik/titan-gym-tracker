import { Link } from "wouter";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background text-foreground p-4">
      <div className="cyber-card max-w-md w-full p-8 rounded-lg text-center border-destructive/50">
        <div className="mb-6 flex justify-center">
          <div className="p-4 bg-destructive/10 rounded-full border border-destructive animate-pulse shadow-[0_0_20px_rgba(255,50,50,0.4)]">
            <AlertTriangle className="h-12 w-12 text-destructive" />
          </div>
        </div>

        <h1 className="text-4xl font-bold font-display text-destructive mb-4 tracking-widest">ERROR 404</h1>
        <p className="text-muted-foreground font-mono mb-8">
          The sector you are trying to access does not exist or has been corrupted.
        </p>

        <Link href="/">
          <button className="w-full py-4 bg-foreground text-background font-bold uppercase tracking-widest hover:bg-white/90 transition-all font-display">
            Return to Base
          </button>
        </Link>
      </div>
    </div>
  );
}
