import { Card, CardContent } from "@/components/ui/card";

export function TestimonialsSection() {
  const testimonials = [
    {
      emoji: "💬",
      quote: "Finally, an ORM that doesn't make me feel dumb.",
      author: "Every Normie Ever",
      bgColor: "from-primary/10"
    },
    {
      emoji: "🎯",
      quote: "It's not an ORM, it's better.",
      author: "The Truth",
      bgColor: "from-secondary/10"
    },
    {
      emoji: "⚡",
      quote: "Automation so good, it should be illegal.",
      author: "Satisfied Developer",
      bgColor: "from-accent/10"
    },
    {
      emoji: "🤔",
      quote: "I pointed it at my database and it just... worked?",
      author: "Confused (Happy) Developer",
      bgColor: "from-blue-500/10"
    },
    {
      emoji: "💪",
      quote: "TypeScript types without the pain.",
      author: "Type Safety Enthusiast",
      bgColor: "from-purple-500/10"
    },
    {
      emoji: "📚",
      quote: "No manual, no problem.",
      author: "Actual Normie",
      bgColor: "from-green-500/10"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-background" data-testid="testimonials-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-black mb-4">What <span className="gradient-text">Normies</span> Are Saying</h2>
          <p className="text-xl text-muted-foreground">Real reactions from real developers (who are definitely real)</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className={`bg-gradient-to-br ${testimonial.bgColor} to-transparent border border-border hover:shadow-xl transition-all`}
              data-testid={`testimonial-card-${index}`}
            >
              <CardContent className="p-8">
                <div className="text-4xl mb-4">{testimonial.emoji}</div>
                <p className="text-lg font-semibold mb-4" data-testid={`testimonial-quote-${index}`}>
                  "{testimonial.quote}"
                </p>
                <p className="text-muted-foreground" data-testid={`testimonial-author-${index}`}>
                  — {testimonial.author}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
