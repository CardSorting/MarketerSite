import { Card, CardContent } from "@/components/ui/card";

export function FeaturesSection() {
  const comparisonData = [
    {
      feature: "Entity Definitions",
      traditional: "Manual, repetitive coding",
      noormme: "Auto-discovered"
    },
    {
      feature: "TypeScript Types",
      traditional: "Hand-written, error-prone",
      noormme: "Auto-generated"
    },
    {
      feature: "Repository Methods",
      traditional: "Manual creation needed",
      noormme: "Intelligent auto-generation"
    },
    {
      feature: "Performance Tuning",
      traditional: "Manual optimization",
      noormme: "Continuous auto-optimization"
    },
    {
      feature: "Index Management",
      traditional: "Manual analysis & creation",
      noormme: "Smart recommendations"
    },
    {
      feature: "Learning Curve",
      traditional: "Steep, complex docs",
      noormme: "Normie-level simple"
    }
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5" data-testid="features-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-black mb-4">The <span className="gradient-text">NO-ORM</span> Philosophy</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Traditional ORMs force you to learn complex abstractions. NOORMME gets out of your way and automates everything.
          </p>
        </div>
        
        {/* Philosophy Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="text-center hover:shadow-xl transition-all hover:-translate-y-1" data-testid="philosophy-card-1">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-ban text-3xl text-red-500"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">NO Manual Definitions</h3>
              <p className="text-muted-foreground">Your database already exists. We discover it automatically. No entity classes to write.</p>
            </CardContent>
          </Card>
          
          <Card className="text-center hover:shadow-xl transition-all hover:-translate-y-1" data-testid="philosophy-card-2">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-magic text-3xl text-blue-500"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">100% Auto-Generated</h3>
              <p className="text-muted-foreground">Types, repositories, and optimizations are created for you. Just point and shoot.</p>
            </CardContent>
          </Card>
          
          <Card className="text-center hover:shadow-xl transition-all hover:-translate-y-1" data-testid="philosophy-card-3">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-rocket text-3xl text-green-500"></i>
              </div>
              <h3 className="text-xl font-bold mb-3">Zero Learning Curve</h3>
              <p className="text-muted-foreground">If you know SQLite, you're ready. No 500-page docs to read. Just normie-level simplicity.</p>
            </CardContent>
          </Card>
        </div>
        
        {/* Comparison Table */}
        <Card className="shadow-xl overflow-hidden" data-testid="comparison-table">
          <div className="bg-gradient-to-r from-primary to-secondary p-6">
            <h3 className="text-2xl font-bold text-white text-center">Why Choose NOORMME Over Traditional ORMs?</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted">
                  <th className="px-6 py-4 text-left font-bold">Feature</th>
                  <th className="px-6 py-4 text-center font-bold text-red-600">
                    <i className="fas fa-times-circle mr-2"></i>Traditional ORMs
                  </th>
                  <th className="px-6 py-4 text-center font-bold text-green-600">
                    <i className="fas fa-check-circle mr-2"></i>NOORMME
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {comparisonData.map((row, index) => (
                  <tr key={index} className="hover:bg-muted/50 transition-colors" data-testid={`comparison-row-${index}`}>
                    <td className="px-6 py-4 font-semibold">{row.feature}</td>
                    <td className="px-6 py-4 text-center text-muted-foreground">{row.traditional}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center px-3 py-1 bg-green-100 text-green-700 rounded-full font-semibold">
                        <i className="fas fa-magic mr-2"></i>{row.noormme}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </section>
  );
}
