import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { CodeDemoSection } from "@/components/code-demo-section";
import { FeaturesSection } from "@/components/features-section";
import { CliSection } from "@/components/cli-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { QuickstartSection } from "@/components/quickstart-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen w-full" data-testid="home-page">
      <Navigation />
      <HeroSection />
      <CodeDemoSection />
      <FeaturesSection />
      <CliSection />
      <TestimonialsSection />
      <QuickstartSection />
      <Footer />
      
      {/* Copy to Clipboard Notification */}
      <div id="copyNotification" className="fixed bottom-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg transform translate-y-20 transition-transform duration-300 flex items-center space-x-2">
        <i className="fas fa-check-circle"></i>
        <span>Copied to clipboard!</span>
      </div>
    </div>
  );
}
