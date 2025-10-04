import { Card, CardContent } from "@/components/ui/card";

export function CliSection() {
  const cliCommands = [
    {
      name: "analyze",
      icon: "fas fa-chart-line",
      color: "from-blue-600 to-blue-500",
      borderColor: "hover:border-primary",
      description: "Intelligent performance analysis & recommendations",
      command: "$ npx noormme analyze --database ./app.sqlite --report",
      output: [
        "🔍 Analyzing database performance...",
        "📊 Found 15 tables, 47 columns",
        "⚡ 3 slow queries detected",
        { text: "💡 Generated 5 index recommendations", color: "text-green-400" }
      ],
      features: [
        { icon: "fas fa-check text-green-400", text: "Query pattern analysis", color: "text-green-400" },
        { icon: "fas fa-check text-green-400", text: "Slow query identification", color: "text-green-400" },
        { icon: "fas fa-check text-green-400", text: "Index recommendations", color: "text-green-400" }
      ]
    },
    {
      name: "optimize",
      icon: "fas fa-bolt",
      color: "from-cyan-600 to-cyan-500",
      borderColor: "hover:border-secondary",
      description: "Auto-optimize database performance",
      command: "$ npx noormme optimize --database ./app.sqlite",
      output: [
        "⚡ Applying optimizations...",
        "✓ WAL mode enabled",
        "✓ Cache size optimized (2000 pages)",
        { text: "✓ 3 indexes created", color: "text-green-400" }
      ],
      features: [
        { icon: "fas fa-check text-cyan-400", text: "PRAGMA optimizations", color: "text-cyan-400" },
        { icon: "fas fa-check text-cyan-400", text: "Automatic index creation", color: "text-cyan-400" },
        { icon: "fas fa-check text-cyan-400", text: "WAL mode configuration", color: "text-cyan-400" }
      ]
    },
    {
      name: "migrate",
      icon: "fas fa-database",
      color: "from-amber-600 to-amber-500",
      borderColor: "hover:border-accent",
      description: "Smart schema migration management",
      command: "$ npx noormme migrate --latest",
      output: [
        "📝 Applying migrations...",
        "✓ 20240115_create_users.sql",
        "✓ 20240116_add_profiles.sql",
        { text: "✓ All migrations applied successfully", color: "text-green-400" }
      ],
      features: [
        { icon: "fas fa-check text-amber-400", text: "Auto-generate migrations", color: "text-amber-400" },
        { icon: "fas fa-check text-amber-400", text: "Rollback support", color: "text-amber-400" },
        { icon: "fas fa-check text-amber-400", text: "Migration tracking", color: "text-amber-400" }
      ]
    },
    {
      name: "watch",
      icon: "fas fa-eye",
      color: "from-purple-600 to-purple-500",
      borderColor: "hover:border-purple-500",
      description: "Continuous monitoring & auto-optimization",
      command: "$ npx noormme watch --auto-optimize --auto-index",
      output: [
        "👁️  Monitoring database...",
        "📊 Performance: 95/100",
        "🔧 Auto-optimized: 2 queries",
        { text: "💡 Created index on users.email", color: "text-green-400" }
      ],
      features: [
        { icon: "fas fa-check text-purple-400", text: "Real-time monitoring", color: "text-purple-400" },
        { icon: "fas fa-check text-purple-400", text: "Auto-optimization", color: "text-purple-400" },
        { icon: "fas fa-check text-purple-400", text: "Desktop notifications", color: "text-purple-400" }
      ]
    }
  ];

  return (
    <section id="cli" className="py-20 bg-slate-900 text-white" data-testid="cli-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-black mb-4">Powerful <span className="text-accent">CLI Tools</span></h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Command-line automation for database analysis, optimization, migrations, and monitoring
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {cliCommands.map((cmd, index) => (
            <Card key={cmd.name} className={`bg-slate-800 border-slate-700 overflow-hidden ${cmd.borderColor} transition-colors`} data-testid={`cli-card-${cmd.name}`}>
              <div className={`p-6 bg-gradient-to-r ${cmd.color}`}>
                <div className="flex items-center space-x-3">
                  <i className={`${cmd.icon} text-2xl`}></i>
                  <h3 className="text-2xl font-bold">{cmd.name}</h3>
                </div>
                <p className="mt-2 text-blue-100">{cmd.description}</p>
              </div>
              <CardContent className="p-6">
                <div className="terminal mb-4">
                  <div className="p-4 font-mono text-sm">
                    <div className="text-secondary">{cmd.command}</div>
                    <div className="mt-2 text-gray-400">
                      {cmd.output.map((line, idx) => (
                        <div key={idx} className={typeof line === 'string' ? '' : line.color}>
                          {typeof line === 'string' ? line : line.text}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-gray-300">
                  {cmd.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <i className={`${feature.icon} mr-2`}></i>
                      <span>{feature.text}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
