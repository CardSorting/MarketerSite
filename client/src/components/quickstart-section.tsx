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
    <section id="quickstart" className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white" data-testid="quickstart-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-black mb-4">Ready to Go <span className="text-accent">NO-ORM</span>?</h2>
          <p className="text-xl text-gray-300">Get up and running in minutes with our step-by-step guide</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="flex items-start space-x-4" data-testid="quickstart-step-1">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0 font-bold">1</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Install NOORMME</h3>
                <p className="text-gray-300 mb-3">Add NOORMME to your project with npm, yarn, or pnpm</p>
                <div className="terminal">
                  <div className="p-4 font-mono text-sm">
                    <div className="text-secondary">$ npm install noormme</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-start space-x-4" data-testid="quickstart-step-2">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 font-bold">2</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Initialize Your Database</h3>
                <p className="text-gray-300 mb-3">Point NOORMME at your existing SQLite database</p>
                <div className="code-block rounded-lg p-4 text-sm">
                  <pre>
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
            
            <div className="flex items-start space-x-4" data-testid="quickstart-step-3">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center flex-shrink-0 font-bold">3</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Start Querying</h3>
                <p className="text-gray-300 mb-3">Use auto-generated repositories with full type safety</p>
                <div className="code-block rounded-lg p-4 text-sm">
                  <pre>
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
          
          <Card className="bg-slate-800 border-slate-700" data-testid="quickstart-features">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <i className="fas fa-rocket text-accent mr-3"></i>
                What You Get Automatically
              </h3>
              
              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3" data-testid={`quickstart-feature-${index}`}>
                    <i className={feature.icon}></i>
                    <div>
                      <p className="font-semibold">{feature.title}</p>
                      <p className="text-sm text-gray-400">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 pt-6 border-t border-slate-700">
                <Button asChild className="w-full justify-center" data-testid="view-docs-button">
                  <a href="https://github.com/cardsorting/noormme" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-github mr-3"></i>
                    <span>View Full Documentation</span>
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
