import { Button } from "@/components/ui/button";

export function Navigation() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border" data-testid="navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="text-2xl font-bold gradient-text" data-testid="logo">NOORMME</div>
            <span className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded-full font-semibold">
              NO-ORM
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('features')}
              className="text-muted-foreground hover:text-foreground transition-colors font-medium"
              data-testid="nav-features"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('cli')}
              className="text-muted-foreground hover:text-foreground transition-colors font-medium"
              data-testid="nav-cli"
            >
              CLI Tools
            </button>
            <button 
              onClick={() => scrollToSection('quickstart')}
              className="text-muted-foreground hover:text-foreground transition-colors font-medium"
              data-testid="nav-quickstart"
            >
              Quick Start
            </button>
            <button 
              onClick={() => scrollToSection('testimonials')}
              className="text-muted-foreground hover:text-foreground transition-colors font-medium"
              data-testid="nav-testimonials"
            >
              Why NOORMME
            </button>
            <a 
              href={`${import.meta.env.PROD ? '/MarketerSite' : ''}/docs`}
              className="text-muted-foreground hover:text-foreground transition-colors font-medium"
              data-testid="nav-docs"
            >
              <i className="fas fa-book mr-1"></i> Docs
            </a>
            <a 
              href="https://github.com/cardsorting/noormme" 
              className="text-muted-foreground hover:text-foreground transition-colors font-medium"
              data-testid="nav-github"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-github mr-1"></i> GitHub
            </a>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button 
              onClick={() => scrollToSection('quickstart')}
              className="hidden sm:inline-flex"
              data-testid="nav-get-started"
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
