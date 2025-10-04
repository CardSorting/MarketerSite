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
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-gray-300 py-20 border-t border-slate-700/50 relative overflow-hidden" data-testid="footer">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-white/5"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 lg:gap-16">
          <div className="md:col-span-1" data-testid="footer-brand">
            <div className="relative mb-6">
              <div className="text-3xl lg:text-4xl font-black bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient-x">
                NOORMME
              </div>
              <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 rounded-full opacity-60"></div>
            </div>
            <p className="text-base text-gray-300 mb-6 leading-relaxed font-medium max-w-sm">
              The NO-ORM for Normies. SQLite automation so simple, anyone can use it.
            </p>
            <div className="flex items-center space-x-4">
              <div className="group">
                <img src="https://img.shields.io/npm/v/noormme" alt="npm version" className="h-6 transition-transform group-hover:scale-105" />
              </div>
              <div className="group">
                <img src="https://img.shields.io/npm/dm/noormme" alt="npm downloads" className="h-6 transition-transform group-hover:scale-105" />
              </div>
            </div>
          </div>
          
          <div data-testid="footer-quick-links">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                <i className="fas fa-bolt text-white text-sm"></i>
              </div>
              <h4 className="text-lg font-bold text-white">Quick Links</h4>
            </div>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  {link.external ? (
                    <a href={link.href} className="group flex items-center text-gray-300 hover:text-white transition-all duration-200 text-sm font-medium" target="_blank" rel="noopener noreferrer" data-testid={`footer-link-${link.text.toLowerCase().replace(' ', '-')}`}>
                      <span className="group-hover:translate-x-1 transition-transform">{link.text}</span>
                      <i className="fas fa-external-link-alt ml-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity"></i>
                    </a>
                  ) : (
                    <button 
                      onClick={() => scrollToSection(link.href.replace('#', ''))}
                      className="group flex items-center text-gray-300 hover:text-white transition-all duration-200 text-sm font-medium text-left"
                      data-testid={`footer-link-${link.text.toLowerCase().replace(' ', '-')}`}
                    >
                      <span className="group-hover:translate-x-1 transition-transform">{link.text}</span>
                      <i className="fas fa-arrow-right ml-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity"></i>
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
          
          <div data-testid="footer-documentation">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
                <i className="fas fa-book text-white text-sm"></i>
              </div>
              <h4 className="text-lg font-bold text-white">Documentation</h4>
            </div>
            <ul className="space-y-3">
              {docLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="group flex items-center text-gray-300 hover:text-white transition-all duration-200 text-sm font-medium" data-testid={`footer-doc-${link.text.toLowerCase().replace(' ', '-')}`}>
                    <span className="group-hover:translate-x-1 transition-transform">{link.text}</span>
                    <i className="fas fa-arrow-right ml-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity"></i>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div data-testid="footer-community">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg flex items-center justify-center mr-3">
                <i className="fas fa-users text-white text-sm"></i>
              </div>
              <h4 className="text-lg font-bold text-white">Community</h4>
            </div>
            <ul className="space-y-3">
              {communityLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="group flex items-center text-gray-300 hover:text-white transition-all duration-200 text-sm font-medium" target={link.external ? "_blank" : undefined} rel={link.external ? "noopener noreferrer" : undefined} data-testid={`footer-community-${link.text.toLowerCase().replace(' ', '-')}`}>
                    <span className="group-hover:translate-x-1 transition-transform">{link.text}</span>
                    <i className={`${link.external ? 'fas fa-external-link-alt' : 'fas fa-arrow-right'} ml-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity`}></i>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-slate-700/50 flex flex-col lg:flex-row justify-between items-center gap-6" data-testid="footer-bottom">
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
            <p className="text-sm text-gray-400 font-medium">
              © 2024 NOORMME. Released under the 
            </p>
            <a href="https://opensource.org/licenses/MIT" className="group inline-flex items-center text-accent hover:text-accent/80 transition-colors font-semibold" data-testid="footer-license-link">
              <span className="group-hover:underline">MIT License</span>
              <i className="fas fa-external-link-alt ml-1 text-xs opacity-70 group-hover:opacity-100 transition-opacity"></i>
            </a>
          </div>
          
          <div className="flex items-center space-x-6" data-testid="footer-social">
            <a href="https://github.com/cardsorting/noormme" className="group relative w-10 h-10 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110" target="_blank" rel="noopener noreferrer" data-testid="footer-github">
              <i className="fab fa-github text-gray-400 group-hover:text-white transition-colors text-lg"></i>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </a>
            <a href="https://www.npmjs.com/package/noormme" className="group relative w-10 h-10 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110" target="_blank" rel="noopener noreferrer" data-testid="footer-npm">
              <i className="fab fa-npm text-gray-400 group-hover:text-white transition-colors text-lg"></i>
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-pink-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </a>
            <a href="https://twitter.com" className="group relative w-10 h-10 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110" target="_blank" rel="noopener noreferrer" data-testid="footer-twitter">
              <i className="fab fa-twitter text-gray-400 group-hover:text-white transition-colors text-lg"></i>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-cyan-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
