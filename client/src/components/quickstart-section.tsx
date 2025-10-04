import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function QuickstartSection() {
  const features = [
    {
      icon: "fas fa-check-circle text-green-400",
      title: "Schema Discovery",
      description: "All tables, columns, and relationships auto-detected"
    },
    {
      icon: "fas fa-check-circle text-green-400",
      title: "TypeScript Types",
      description: "Fully typed interfaces generated from your schema"
    },
    {
      icon: "fas fa-check-circle text-green-400",
      title: "CRUD Repositories",
      description: "Intelligent methods like findByEmail, findManyByStatus"
    },
    {
      icon: "fas fa-check-circle text-green-400",
      title: "Performance Optimization",
      description: "WAL mode, optimal cache, and PRAGMA settings applied"
    },
    {
      icon: "fas fa-check-circle text-green-400",
      title: "Index Recommendations",
      description: "Smart suggestions based on your query patterns"
    },
    {
      icon: "fas fa-check-circle text-green-400",
      title: "Migration Support",
      description: "Automated schema change management"
    }
  ];

  return (
    <section id="quickstart" className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden" data-testid="quickstart-section">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-white/5"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-6">
            <i className="fas fa-rocket text-accent"></i>
            <span className="text-sm font-semibold">Quick Start Guide</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-tight">
            Ready to Go{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient-x">
                NO-ORM
              </span>
              <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 rounded-full opacity-60"></div>
            </span>
            ?
          </h2>
          <p className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto font-medium">Get up and running in minutes with our step-by-step guide</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div className="group relative" data-testid="quickstart-step-1">
              <div className="absolute -left-4 top-0 w-px h-full bg-gradient-to-b from-blue-500 to-transparent opacity-30"></div>
              <div className="flex items-start space-x-6">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-white shadow-lg group-hover:shadow-blue-500/25 transition-all duration-300">
                    1
                  </div>
                  <div className="absolute inset-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-300 transition-colors">Install NOORMME</h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">Add NOORMME to your project with npm, yarn, or pnpm</p>
                  <div className="terminal group/terminal">
                    <div className="p-4 font-mono text-sm bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-lg">
                      <div className="text-green-400 flex items-center">
                        <span className="mr-2">$</span>
                        <span className="text-white">npm install noormme</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="group relative" data-testid="quickstart-step-2">
              <div className="absolute -left-4 top-0 w-px h-full bg-gradient-to-b from-purple-500 to-transparent opacity-30"></div>
              <div className="flex items-start space-x-6">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-white shadow-lg group-hover:shadow-purple-500/25 transition-all duration-300">
                    2
                  </div>
                  <div className="absolute inset-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-purple-300 transition-colors">Initialize Your Database</h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">Point NOORMME at your existing SQLite database</p>
                  <div className="code-block rounded-lg p-4 text-sm bg-slate-900/50 backdrop-blur-sm border border-slate-700/50">
                    <pre className="font-mono">
                      <span className="code-keyword">import</span> {'{ NOORMME }'} <span className="code-keyword">from</span> <span className="code-string">'noormme'</span>
                      {'\n\n'}
                      <span className="code-keyword">const</span> db = <span className="code-keyword">new</span> <span className="code-function">NOORMME</span>({'{'}
                      {'\n  '}dialect: <span className="code-string">'sqlite'</span>,
                      {'\n  '}connection: {'{ '}
                      {'\n    '}database: <span className="code-string">'./app.sqlite'</span> 
                      {'\n  }{'}
                      {'\n}'})
                      {'\n\n'}
                      <span className="code-keyword">await</span> db.<span className="code-function">initialize</span>()
                    </pre>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="group relative" data-testid="quickstart-step-3">
              <div className="absolute -left-4 top-0 w-px h-full bg-gradient-to-b from-pink-500 to-transparent opacity-30"></div>
              <div className="flex items-start space-x-6">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-white shadow-lg group-hover:shadow-pink-500/25 transition-all duration-300">
                    3
                  </div>
                  <div className="absolute inset-0 w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-pink-300 transition-colors">Start Querying</h3>
                  <p className="text-gray-300 mb-4 leading-relaxed">Use auto-generated repositories with full type safety</p>
                  <div className="code-block rounded-lg p-4 text-sm bg-slate-900/50 backdrop-blur-sm border border-slate-700/50">
                    <pre className="font-mono">
                      <span className="code-keyword">const</span> userRepo = db.<span className="code-function">getRepository</span>(<span className="code-string">'users'</span>)
                      {'\n\n'}
                      <span className="code-comment">// Auto-generated methods</span>
                      {'\n'}
                      <span className="code-keyword">const</span> users = <span className="code-keyword">await</span> userRepo.<span className="code-function">findAll</span>()
                      {'\n'}
                      <span className="code-keyword">const</span> user = <span className="code-keyword">await</span> userRepo.<span className="code-function">findById</span>(<span className="code-number">1</span>)
                      {'\n\n'}
                      <span className="code-comment">// Create, update, delete</span>
                      {'\n'}
                      <span className="code-keyword">await</span> userRepo.<span className="code-function">create</span>({'{ '}
                      {'\n  '}name: <span className="code-string">'Jane'</span> 
                      {'\n}'})
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <Card className="bg-slate-800/80 backdrop-blur-sm border-slate-700/50 shadow-2xl hover:shadow-slate-900/50 transition-all duration-300 group" data-testid="quickstart-features">
            <CardContent className="p-8">
              <div className="flex items-center mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-orange-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                  <i className="fas fa-rocket text-white text-lg"></i>
                </div>
                <h3 className="text-2xl font-bold text-white">What You Get Automatically</h3>
              </div>
              
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div key={index} className="group/feature flex items-start space-x-4 p-4 rounded-lg hover:bg-slate-700/30 transition-all duration-200" data-testid={`quickstart-feature-${index}`}>
                    <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-500 rounded-lg flex items-center justify-center flex-shrink-0 group-hover/feature:scale-110 transition-transform">
                      <i className="fas fa-check text-white text-sm"></i>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-white mb-1 group-hover/feature:text-green-300 transition-colors">{feature.title}</p>
                      <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-10 pt-6 border-t border-slate-700/50">
                <Button asChild className="w-full justify-center bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group/button" data-testid="view-docs-button">
                  <a href="https://github.com/cardsorting/noormme" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-github mr-3 group-hover/button:scale-110 transition-transform"></i>
                    <span>View Full Documentation</span>
                    <i className="fas fa-arrow-right ml-3 group-hover/button:translate-x-1 transition-transform"></i>
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
