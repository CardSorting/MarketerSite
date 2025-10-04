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
    <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-slate-100 relative overflow-hidden" data-testid="code-demo-section">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-slate-900/5"></div>
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-slate-900/10 backdrop-blur-sm rounded-full px-6 py-3 mb-6">
            <i className="fas fa-bolt text-accent"></i>
            <span className="text-sm font-semibold text-slate-700">Lightning Fast Setup</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-6 leading-tight text-slate-900">
            Get Started in{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 bg-clip-text text-transparent animate-gradient-x">
                30 Seconds
              </span>
              <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 rounded-full opacity-60"></div>
            </span>
          </h2>
          <p className="text-xl sm:text-2xl text-slate-600 max-w-3xl mx-auto font-medium leading-relaxed">
            No manual setup. No configuration files. Just point NOORMME at your database and watch the magic happen.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Step 1 */}
          <Card className="group hover:shadow-2xl transition-all duration-300 bg-white/80 backdrop-blur-sm border-slate-200/50 hover:border-blue-300/50" data-testid="step-1-card">
            <CardContent className="p-8">
              <div className="relative mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-blue-500/25 transition-all duration-300">
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
                <div className="absolute inset-0 w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900 group-hover:text-blue-600 transition-colors">Install Package</h3>
              <div className="terminal mb-4 bg-slate-900/95 backdrop-blur-sm border border-slate-700/50 rounded-lg overflow-hidden">
                <div className="terminal-header bg-slate-800/50">
                  <span className="terminal-dot bg-red-500"></span>
                  <span className="terminal-dot bg-yellow-500"></span>
                  <span className="terminal-dot bg-green-500"></span>
                </div>
                <div className="p-4 font-mono text-sm">
                  <div className="text-green-400 flex items-center">
                    <span className="mr-2">$</span>
                    <span className="text-white">npm install noormme</span>
                  </div>
                </div>
              </div>
              <p className="text-slate-600 font-medium">One command to get started</p>
            </CardContent>
          </Card>
          
          {/* Step 2 */}
          <Card className="group hover:shadow-2xl transition-all duration-300 bg-white/80 backdrop-blur-sm border-slate-200/50 hover:border-purple-300/50" data-testid="step-2-card">
            <CardContent className="p-8">
              <div className="relative mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-purple-500/25 transition-all duration-300">
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
                <div className="absolute inset-0 w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900 group-hover:text-purple-600 transition-colors">Connect Database</h3>
              <div className="code-block rounded-lg p-4 text-sm mb-4 bg-slate-900/95 backdrop-blur-sm border border-slate-700/50">
                <div className="font-mono">
                  <div><span className="code-keyword">import</span> {'{ NOORMME }'} <span className="code-keyword">from</span> <span className="code-string">'noormme'</span></div>
                  <div className="mt-2"><span className="code-keyword">const</span> db = <span className="code-keyword">new</span> <span className="code-function">NOORMME</span>({'{'})</div>
                  <div>&nbsp;&nbsp;dialect: <span className="code-string">'sqlite'</span></div>
                  <div>{'}'}{')'})</div>
                </div>
              </div>
              <p className="text-slate-600 font-medium">Point to your existing database</p>
            </CardContent>
          </Card>
          
          {/* Step 3 */}
          <Card className="group hover:shadow-2xl transition-all duration-300 bg-white/80 backdrop-blur-sm border-slate-200/50 hover:border-pink-300/50" data-testid="step-3-card">
            <CardContent className="p-8">
              <div className="relative mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-pink-500/25 transition-all duration-300">
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
                <div className="absolute inset-0 w-14 h-14 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900 group-hover:text-pink-600 transition-colors">Start Building</h3>
              <div className="code-block rounded-lg p-4 text-sm mb-4 bg-slate-900/95 backdrop-blur-sm border border-slate-700/50">
                <div className="font-mono">
                  <div><span className="code-keyword">const</span> repo = db.<span className="code-function">getRepository</span>(<span className="code-string">'users'</span>)</div>
                  <div className="mt-2"><span className="code-keyword">const</span> users = <span className="code-keyword">await</span> repo.<span className="code-function">findAll</span>()</div>
                  <div><span className="code-comment">// Auto-generated, type-safe!</span></div>
                </div>
              </div>
              <p className="text-slate-600 font-medium">Types & repos auto-generated</p>
            </CardContent>
          </Card>
        </div>
        
        {/* Full Code Example */}
        <div className="relative max-w-5xl mx-auto" data-testid="full-code-example">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 rounded-2xl blur opacity-20"></div>
          <div className="relative terminal bg-slate-900/95 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden shadow-2xl">
            <div className="terminal-header bg-slate-800/80 backdrop-blur-sm flex justify-between items-center border-b border-slate-700/50">
              <div className="flex items-center">
                <span className="terminal-dot bg-red-500"></span>
                <span className="terminal-dot bg-yellow-500"></span>
                <span className="terminal-dot bg-green-500"></span>
                <span className="ml-4 text-sm text-slate-300 font-medium">example.ts</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(fullCodeExample)}
                className="text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all duration-200 group"
                data-testid="copy-full-code-button"
              >
                <i className="fas fa-copy group-hover:scale-110 transition-transform"></i>
              </Button>
            </div>
            <div className="p-8 font-mono text-sm overflow-x-auto">
              <pre className="text-slate-300 leading-relaxed">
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
        </div>
        
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200/50 rounded-full px-6 py-4">
            <div className="w-8 h-8 bg-gradient-to-br from-accent to-orange-500 rounded-full flex items-center justify-center">
              <i className="fas fa-magic text-white text-sm"></i>
            </div>
            <p className="text-slate-700 font-semibold">
              NOORMME automatically discovers your schema, generates types, and creates optimized repositories
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
