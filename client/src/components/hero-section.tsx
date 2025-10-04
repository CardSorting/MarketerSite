import { Button } from "@/components/ui/button";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";

export function HeroSection() {
  const { copyToClipboard } = useCopyToClipboard();

  return (
    <section className="relative overflow-hidden hero-gradient text-white py-20 sm:py-32" data-testid="hero-section">
      <div className="absolute inset-0 bg-grid-white/10"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center animate-fade-in">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <span className="text-sm font-semibold">🎉 The Anti-ORM ORM</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black mb-6 leading-tight" data-testid="hero-title">
            <span className="relative inline-block bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient-x">
              SQLite automation
            </span>
            <br/>
            <span className="text-white/90">so simple, even</span>
            <br/>
            <span className="relative inline-block group">
              <span className="relative z-10 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent font-black animate-pulse">
                normies
              </span>
              <svg className="absolute -bottom-2 left-0 w-full opacity-80 group-hover:opacity-100 transition-opacity" viewBox="0 0 300 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 10C71.5 2.5 228.5 2.5 298 10" stroke="url(#gradient)" strokeWidth="4" strokeLinecap="round"/>
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="hsl(38, 92%, 50%)" />
                    <stop offset="50%" stopColor="hsl(20, 100%, 50%)" />
                    <stop offset="100%" stopColor="hsl(0, 100%, 50%)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 via-orange-500/20 to-red-500/20 blur-xl rounded-lg -z-10 group-hover:blur-2xl transition-all"></div>
            </span>
            <br/>
            <span className="text-white/90">can use it</span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-white/90 mb-10 max-w-3xl mx-auto font-medium" data-testid="hero-subtitle">
            Auto-generate TypeScript types, repositories, and optimizations from your existing SQLite database. <span className="font-bold text-accent">Zero configuration required.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button 
              onClick={() => copyToClipboard('npm install noormme')}
              className="group flex items-center space-x-3 bg-white text-gray-900 px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-2xl h-auto"
              data-testid="npm-install-button"
            >
              <i className="fas fa-download"></i>
              <span>npm install noormme</span>
              <i className="fas fa-copy text-sm opacity-0 group-hover:opacity-100 transition-opacity"></i>
            </Button>
            
            <Button 
              asChild
              variant="outline"
              className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all h-auto"
              data-testid="github-button"
            >
              <a href="https://github.com/cardsorting/noormme" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-github"></i>
                <span>View on GitHub</span>
              </a>
            </Button>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm" data-testid="hero-features">
            <div className="flex items-center space-x-2">
              <i className="fas fa-check-circle text-accent"></i>
              <span>TypeScript 5.9+</span>
            </div>
            <div className="flex items-center space-x-2">
              <i className="fas fa-check-circle text-accent"></i>
              <span>Node.js 20+</span>
            </div>
            <div className="flex items-center space-x-2">
              <i className="fas fa-check-circle text-accent"></i>
              <span>MIT License</span>
            </div>
            <div className="flex items-center space-x-2">
              <i className="fas fa-check-circle text-accent"></i>
              <span>Built on Kysely</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="hsl(210, 40%, 98%)"/>
        </svg>
      </div>
    </section>
  );
}
