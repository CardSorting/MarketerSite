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
    <footer className="bg-slate-900 text-gray-300 py-12 border-t border-slate-800" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div data-testid="footer-brand">
            <div className="text-2xl font-bold gradient-text mb-4">NOORMME</div>
            <p className="text-sm text-gray-400 mb-4">The NO-ORM for Normies. SQLite automation so simple, anyone can use it.</p>
            <div className="flex items-center space-x-3">
              <img src="https://img.shields.io/npm/v/noormme" alt="npm version" className="h-5" />
              <img src="https://img.shields.io/npm/dm/noormme" alt="npm downloads" className="h-5" />
            </div>
          </div>
          
          <div data-testid="footer-quick-links">
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  {link.external ? (
                    <a href={link.href} className="hover:text-white transition-colors" target="_blank" rel="noopener noreferrer" data-testid={`footer-link-${link.text.toLowerCase().replace(' ', '-')}`}>
                      {link.text}
                    </a>
                  ) : (
                    <button 
                      onClick={() => scrollToSection(link.href.replace('#', ''))}
                      className="hover:text-white transition-colors text-left"
                      data-testid={`footer-link-${link.text.toLowerCase().replace(' ', '-')}`}
                    >
                      {link.text}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
          
          <div data-testid="footer-documentation">
            <h4 className="font-bold text-white mb-4">Documentation</h4>
            <ul className="space-y-2 text-sm">
              {docLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="hover:text-white transition-colors" data-testid={`footer-doc-${link.text.toLowerCase().replace(' ', '-')}`}>
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div data-testid="footer-community">
            <h4 className="font-bold text-white mb-4">Community</h4>
            <ul className="space-y-2 text-sm">
              {communityLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="hover:text-white transition-colors" target={link.external ? "_blank" : undefined} rel={link.external ? "noopener noreferrer" : undefined} data-testid={`footer-community-${link.text.toLowerCase().replace(' ', '-')}`}>
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center" data-testid="footer-bottom">
          <p className="text-sm text-gray-400">
            © 2024 NOORMME. Released under the 
            <a href="https://opensource.org/licenses/MIT" className="text-accent hover:underline ml-1" data-testid="footer-license-link">
              MIT License
            </a>
          </p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0" data-testid="footer-social">
            <a href="https://github.com/cardsorting/noormme" className="text-gray-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer" data-testid="footer-github">
              <i className="fab fa-github text-xl"></i>
            </a>
            <a href="https://www.npmjs.com/package/noormme" className="text-gray-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer" data-testid="footer-npm">
              <i className="fab fa-npm text-xl"></i>
            </a>
            <a href="https://twitter.com" className="text-gray-400 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer" data-testid="footer-twitter">
              <i className="fab fa-twitter text-xl"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
