import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";

export function CodeDemoSection() {
  const { copyToClipboard } = useCopyToClipboard();

  const fullCodeExample = `import { NOORMME } from 'noormme'

// 1. Connect to your existing database
const db = new NOORMME({
  dialect: 'sqlite',
  connection: { database: './app.sqlite' }
})

await db.initialize()

// 2. Get auto-generated repository (fully typed!)
const userRepo = db.getRepository('users')

// 3. Use intelligent auto-generated methods
const users = await userRepo.findAll()
const user = await userRepo.findByEmail('john@example.com')
const activeUsers = await userRepo.findManyByStatus('active')

// 4. Full CRUD with type safety
const newUser = await userRepo.create({
  name: 'Jane Doe',
  email: 'jane@example.com'
})`;

  return (
    <section className="py-20 bg-background" data-testid="code-demo-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-black mb-4">
            Get Started in <span className="gradient-text">30 Seconds</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            No manual setup. No configuration files. Just point NOORMME at your database and watch the magic happen.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* Step 1 */}
          <Card className="hover:shadow-xl transition-shadow" data-testid="step-1-card">
            <CardContent className="p-8">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Install Package</h3>
              <div className="terminal mb-4">
                <div className="terminal-header">
                  <span className="terminal-dot bg-red-500"></span>
                  <span className="terminal-dot bg-yellow-500"></span>
                  <span className="terminal-dot bg-green-500"></span>
                </div>
                <div className="p-4 font-mono text-sm">
                  <div className="text-secondary">$</div>
                  <div className="text-white">npm install noormme</div>
                </div>
              </div>
              <p className="text-muted-foreground">One command to get started</p>
            </CardContent>
          </Card>
          
          {/* Step 2 */}
          <Card className="hover:shadow-xl transition-shadow" data-testid="step-2-card">
            <CardContent className="p-8">
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-6">
                <span className="text-2xl font-bold text-secondary">2</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Connect Database</h3>
              <div className="code-block rounded-lg p-4 text-sm mb-4">
                <div><span className="code-keyword">import</span> {'{ NOORMME }'} <span className="code-keyword">from</span> <span className="code-string">'noormme'</span></div>
                <div className="mt-2"><span className="code-keyword">const</span> db = <span className="code-keyword">new</span> <span className="code-function">NOORMME</span>({'{'})</div>
                <div>&nbsp;&nbsp;dialect: <span className="code-string">'sqlite'</span></div>
                <div>{'}'}{')'})</div>
              </div>
              <p className="text-muted-foreground">Point to your existing database</p>
            </CardContent>
          </Card>
          
          {/* Step 3 */}
          <Card className="hover:shadow-xl transition-shadow" data-testid="step-3-card">
            <CardContent className="p-8">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <span className="text-2xl font-bold text-accent">3</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Start Building</h3>
              <div className="code-block rounded-lg p-4 text-sm mb-4">
                <div><span className="code-keyword">const</span> repo = db.<span className="code-function">getRepository</span>(<span className="code-string">'users'</span>)</div>
                <div className="mt-2"><span className="code-keyword">const</span> users = <span className="code-keyword">await</span> repo.<span className="code-function">findAll</span>()</div>
                <div><span className="code-comment">// Auto-generated, type-safe!</span></div>
              </div>
              <p className="text-muted-foreground">Types & repos auto-generated</p>
            </CardContent>
          </Card>
        </div>
        
        {/* Full Code Example */}
        <div className="terminal max-w-4xl mx-auto" data-testid="full-code-example">
          <div className="terminal-header flex justify-between items-center">
            <div>
              <span className="terminal-dot bg-red-500"></span>
              <span className="terminal-dot bg-yellow-500"></span>
              <span className="terminal-dot bg-green-500"></span>
              <span className="ml-4 text-sm text-gray-400">example.ts</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => copyToClipboard(fullCodeExample)}
              className="text-gray-400 hover:text-white transition-colors"
              data-testid="copy-full-code-button"
            >
              <i className="fas fa-copy"></i>
            </Button>
          </div>
          <div className="p-6 font-mono text-sm overflow-x-auto">
            <pre className="text-gray-300">
              <span className="code-keyword">import</span> {'{ NOORMME }'} <span className="code-keyword">from</span> <span className="code-string">'noormme'</span>
              {'\n\n'}
              <span className="code-comment">// 1. Connect to your existing database</span>
              {'\n'}
              <span className="code-keyword">const</span> db = <span className="code-keyword">new</span> <span className="code-function">NOORMME</span>({'{'}
              {'\n  '}dialect: <span className="code-string">'sqlite'</span>,
              {'\n  '}connection: {'{ '}database: <span className="code-string">'./app.sqlite'</span> {'}'}
              {'\n}'})
              {'\n\n'}
              <span className="code-keyword">await</span> db.<span className="code-function">initialize</span>()
              {'\n\n'}
              <span className="code-comment">// 2. Get auto-generated repository (fully typed!)</span>
              {'\n'}
              <span className="code-keyword">const</span> userRepo = db.<span className="code-function">getRepository</span>(<span className="code-string">'users'</span>)
              {'\n\n'}
              <span className="code-comment">// 3. Use intelligent auto-generated methods</span>
              {'\n'}
              <span className="code-keyword">const</span> users = <span className="code-keyword">await</span> userRepo.<span className="code-function">findAll</span>()
              {'\n'}
              <span className="code-keyword">const</span> user = <span className="code-keyword">await</span> userRepo.<span className="code-function">findByEmail</span>(<span className="code-string">'john@example.com'</span>)
              {'\n'}
              <span className="code-keyword">const</span> activeUsers = <span className="code-keyword">await</span> userRepo.<span className="code-function">findManyByStatus</span>(<span className="code-string">'active'</span>)
              {'\n\n'}
              <span className="code-comment">// 4. Full CRUD with type safety</span>
              {'\n'}
              <span className="code-keyword">const</span> newUser = <span className="code-keyword">await</span> userRepo.<span className="code-function">create</span>({'{'}
              {'\n  '}name: <span className="code-string">'Jane Doe'</span>,
              {'\n  '}email: <span className="code-string">'jane@example.com'</span>
              {'\n}'})
            </pre>
          </div>
        </div>
        
        <div className="text-center mt-8">
          <p className="text-muted-foreground">
            <i className="fas fa-magic text-accent mr-2"></i>
            NOORMME automatically discovers your schema, generates types, and creates optimized repositories
          </p>
        </div>
      </div>
    </section>
  );
}
