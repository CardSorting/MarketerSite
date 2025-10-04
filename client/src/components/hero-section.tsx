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
            SQLite automation<br/>so simple, even<br/>
            <span className="relative inline-block">
              normies
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 10C71.5 2.5 228.5 2.5 298 10" stroke="hsl(38, 92%, 50%)" strokeWidth="4" strokeLinecap="round"/>
              </svg>
            </span>
            can use it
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
