export function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-6 py-12 px-4 md:px-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            &copy; {new Date().getFullYear()} InvestVision AI. Institutional grade investment intelligence.
          </p>
          <p className="text-xs text-muted-foreground/60 text-center md:text-left">
            Built with Next.js 16, React 19, Gemini 2.5 Flash, Tavily, and Tailwind CSS v4.
          </p>
        </div>
        
        <div className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <a href="https://github.com/subramanyambattari" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/subramanyam-battari/" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">
            LinkedIn
          </a>
          <a href="https://www.subramanyam.live/" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors">
            Portfolio
          </a>
          <div className="h-4 w-[1px] bg-border/60" />
          <span className="text-xs text-muted-foreground/40 font-mono">v1.0.0</span>
        </div>
      </div>
    </footer>
  );
}
