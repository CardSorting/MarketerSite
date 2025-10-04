export function Footer() {
  const quickLinks = [
    { href: "#features", text: "Features" },
    { href: "#cli", text: "CLI Tools" },
    { href: "#quickstart", text: "Quick Start" },
    { href: "https://github.com/cardsorting/noormme", text: "GitHub", external: true }
  ];

  const docLinks = [
    { href: "#", text: "API Reference" },
    { href: "#", text: "TypeScript Guide" },
    { href: "#", text: "CLI Commands" },
    { href: "#", text: "Examples" }
  ];

  const communityLinks = [
    { href: "https://github.com/cardsorting/noormme/issues", text: "Report Issues", external: true },
    { href: "https://github.com/cardsorting/noormme/pulls", text: "Contribute", external: true },
    { href: "#", text: "Discussions" },
    { href: "#", text: "Changelog" }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-slate-900 text-white py-16 border-t border-slate-600" data-testid="footer" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 lg:gap-12">
          <div className="md:col-span-1" data-testid="footer-brand">
            <div className="mb-6">
              <div className="text-2xl font-bold text-white">
                NOORMME
              </div>
            </div>
            <p className="text-sm text-gray-200 mb-6 leading-relaxed">
              The NO-ORM for Normies. SQLite automation so simple, anyone can use it.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <img 
                src="https://img.shields.io/npm/v/noormme" 
                alt="npm version badge showing current package version" 
                className="h-5" 
                loading="lazy"
              />
              <img 
                src="https://img.shields.io/npm/dm/noormme" 
                alt="npm downloads badge showing download count" 
                className="h-5" 
                loading="lazy"
              />
            </div>
          </div>
          
          <div data-testid="footer-quick-links">
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <nav aria-label="Quick navigation links">
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    {link.external ? (
                      <a 
                        href={link.href} 
                        className="block text-gray-300 hover:text-white transition-colors text-sm py-1 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-slate-900 rounded" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        data-testid={`footer-link-${link.text.toLowerCase().replace(' ', '-')}`}
                        aria-label={`${link.text} (opens in new tab)`}
                      >
                        {link.text}
                      </a>
                    ) : (
                      <button 
                        onClick={() => scrollToSection(link.href.replace('#', ''))}
                        className="block text-gray-300 hover:text-white transition-colors text-sm text-left py-1 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-slate-900 rounded"
                        data-testid={`footer-link-${link.text.toLowerCase().replace(' ', '-')}`}
                        aria-label={`Navigate to ${link.text} section`}
                      >
                        {link.text}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          
          <div data-testid="footer-documentation">
            <h4 className="font-semibold text-white mb-4">Documentation</h4>
            <nav aria-label="Documentation links">
              <ul className="space-y-3">
                {docLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href} 
                      className="block text-gray-300 hover:text-white transition-colors text-sm py-1 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-slate-900 rounded" 
                      data-testid={`footer-doc-${link.text.toLowerCase().replace(' ', '-')}`}
                      aria-label={`View ${link.text} documentation`}
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          
          <div data-testid="footer-community">
            <h4 className="font-semibold text-white mb-4">Community</h4>
            <nav aria-label="Community links">
              <ul className="space-y-3">
                {communityLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href} 
                      className="block text-gray-300 hover:text-white transition-colors text-sm py-1 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-slate-900 rounded" 
                      target={link.external ? "_blank" : undefined} 
                      rel={link.external ? "noopener noreferrer" : undefined} 
                      data-testid={`footer-community-${link.text.toLowerCase().replace(' ', '-')}`}
                      aria-label={link.external ? `${link.text} (opens in new tab)` : `View ${link.text}`}
                    >
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-600 flex flex-col md:flex-row justify-between items-center gap-4" data-testid="footer-bottom">
          <p className="text-sm text-gray-300 text-center md:text-left">
            © 2024 NOORMME. Released under the 
            <a 
              href="https://opensource.org/licenses/MIT" 
              className="text-accent hover:text-accent/80 hover:underline ml-1 font-medium focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-slate-900 rounded" 
              data-testid="footer-license-link"
              aria-label="View MIT License (opens in new tab)"
              target="_blank"
              rel="noopener noreferrer"
            >
              MIT License
            </a>
          </p>
          <nav aria-label="Social media links">
            <div className="flex items-center space-x-4" data-testid="footer-social">
              <a 
                href="https://github.com/cardsorting/noormme" 
                className="text-gray-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-slate-900 rounded p-1" 
                target="_blank" 
                rel="noopener noreferrer" 
                data-testid="footer-github"
                aria-label="Visit NOORMME on GitHub (opens in new tab)"
              >
                <i className="fab fa-github text-xl" aria-hidden="true"></i>
              </a>
              <a 
                href="https://www.npmjs.com/package/noormme" 
                className="text-gray-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-slate-900 rounded p-1" 
                target="_blank" 
                rel="noopener noreferrer" 
                data-testid="footer-npm"
                aria-label="View NOORMME on npm (opens in new tab)"
              >
                <i className="fab fa-npm text-xl" aria-hidden="true"></i>
              </a>
              <a 
                href="https://twitter.com" 
                className="text-gray-300 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-slate-900 rounded p-1" 
                target="_blank" 
                rel="noopener noreferrer" 
                data-testid="footer-twitter"
                aria-label="Follow NOORMME on Twitter (opens in new tab)"
              >
                <i className="fab fa-twitter text-xl" aria-hidden="true"></i>
              </a>
            </div>
          </nav>
        </div>
      </div>
    </footer>
  );
}
