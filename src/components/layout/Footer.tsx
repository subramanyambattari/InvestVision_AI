export function Footer() {
  return (
    <footer className="w-full bg-background border-t border-white/[0.05] pt-16 pb-8 relative z-10 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[300px] bg-primary/5 rounded-full blur-[120px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-8 gap-y-10 mb-12">
          
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="h-7 w-7 rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
                <div className="h-3 w-3 rounded-full bg-white shadow-sm" />
              </div>
              <span className="font-bold text-foreground text-xl tracking-tight">InvestVision Pro</span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm mb-8">
              Institutional grade AI investment intelligence. Stop guessing, start knowing with real-time semantic analysis and algorithmic scoring.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://github.com/subramanyambattari" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors">
                <span className="sr-only">GitHub</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/subramanyam-battari/" target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-white transition-colors">
                <span className="sr-only">LinkedIn</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Platform Links */}
          <div className="col-span-1">
            <h3 className="font-semibold text-foreground text-sm tracking-wider mb-5">Platform</h3>
            <ul className="flex flex-col gap-3">
              <li><a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Dashboard</a></li>
              <li><a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">AI Research</a></li>
              <li><a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Market Scanner</a></li>
              <li><a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Portfolio</a></li>
            </ul>
          </div>

          {/* Resources Links */}
          <div className="col-span-1">
            <h3 className="font-semibold text-foreground text-sm tracking-wider mb-5">Resources</h3>
            <ul className="flex flex-col gap-3">
              <li><a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">API Reference</a></li>
              <li><a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Help Center</a></li>
              <li><a href="https://www.subramanyam.live/" target="_blank" rel="noreferrer" className="text-sm text-zinc-400 hover:text-white transition-colors">Creator Portfolio</a></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="col-span-1">
            <h3 className="font-semibold text-foreground text-sm tracking-wider mb-5">Legal</h3>
            <ul className="flex flex-col gap-3">
              <li><a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Data Security</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 pb-2 border-t border-white/[0.05] flex flex-col items-center justify-center gap-6">
          <p className="text-xs text-zinc-500 text-center leading-relaxed max-w-2xl">
            &copy; {new Date().getFullYear()} InvestVision AI. Institutional grade investment intelligence.<br/>
            Built with Next.js 16, React 19, Gemini 2.5 Flash, Tavily, and Tailwind CSS v4.
          </p>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.02] border border-white/[0.05]">
              <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse" />
              <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Systems Operational</span>
            </div>
            <span className="text-[10px] text-zinc-600 font-mono tracking-widest">v1.0.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
