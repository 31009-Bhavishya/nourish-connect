import { Button } from "@/components/ui/button";
import { BrandCard } from "@/components/BrandCard";
import { RoleCard } from "@/components/RoleCard";
import { FeatureCard } from "@/components/FeatureCard";
import { 
  ShieldCheck, 
  Heart, 
  Building2, 
  TrendingUp,
  Zap,
  MapPin,
  BarChart3,
  Smartphone,
  Users,
  Leaf
} from "lucide-react";
import heroImage from "@/assets/hero-professional.jpg";
import technologyNetwork from "@/assets/technology-network.jpg";
import logisticsTracking from "@/assets/logistics-tracking.jpg";
import analyticsDashboard from "@/assets/analytics-dashboard.jpg";

const Index = () => {
  const brandNames = [
    {
      name: "FeedForward",
      tagline: "Turning surplus into support",
      description: "A forward-thinking platform that transforms food waste into community sustenance. FeedForward emphasizes progress, momentum, and the continuous cycle of giving—perfectly capturing the mission of redirecting resources to where they matter most."
    },
    {
      name: "NourishNet",
      tagline: "Connecting hunger with harvest",
      description: "A network that weaves together food donors and recipients with seamless efficiency. NourishNet symbolizes nourishment through connection, building a robust ecosystem where surplus food flows naturally to communities in need through intelligent matching and real-time coordination."
    },
    {
      name: "RescuePlate",
      tagline: "Every meal matters, nothing wasted",
      description: "A mission-driven platform dedicated to rescuing edible food from waste streams. RescuePlate embodies urgency and action—saving meals from disposal while feeding communities. The name conveys both the problem (food at risk) and the solution (active rescue and redistribution)."
    },
    {
      name: "ShareCircle",
      tagline: "Community-powered food sharing",
      description: "A circular economy platform that closes the loop on food waste through community collaboration. ShareCircle represents the cyclical nature of sustainable giving—where businesses, households, and organizations form an interconnected circle of generosity, supported by technology and data insights."
    },
    {
      name: "HarvestHub",
      tagline: "Where abundance meets need",
      description: "A central platform that aggregates surplus food resources and intelligently distributes them to communities facing food insecurity. HarvestHub positions itself as the marketplace of generosity—a tech-enabled hub where excess harvests from all sources converge to create maximum social impact."
    }
  ];

  const roles = [
    {
      icon: ShieldCheck,
      title: "Admin",
      description: "Manages operations, ensures reliability, and oversees platform integrity for seamless coordination.",
      color: "primary" as const
    },
    {
      icon: Heart,
      title: "Food Donor",
      description: "Lists surplus food, schedules donations, and tracks their positive community impact in real-time.",
      color: "secondary" as const
    },
    {
      icon: Building2,
      title: "Recipient Organization",
      description: "Requests food supplies, arranges delivery logistics, and serves communities facing food insecurity.",
      color: "accent" as const
    },
    {
      icon: TrendingUp,
      title: "Data Analyst",
      description: "Provides insights, identifies patterns, and helps optimize distribution efficiency and outcomes.",
      color: "muted" as const
    }
  ];

  const features = [
    {
      icon: Zap,
      title: "Smart Matching Algorithm",
      description: "AI-powered donor-recipient matching based on food type, quantity, location, and real-time demand patterns for optimal distribution."
    },
    {
      icon: MapPin,
      title: "Real-Time Logistics Tracking",
      description: "GPS-enabled tracking for pickups and deliveries with automated notifications ensuring transparency and accountability."
    },
    {
      icon: Smartphone,
      title: "Cross-Platform Access",
      description: "Responsive web and mobile interfaces providing seamless access for all user roles from any device, anywhere."
    },
    {
      icon: BarChart3,
      title: "Data-Driven Insights",
      description: "Comprehensive analytics dashboard showing impact metrics, trends, and optimization opportunities for continuous improvement."
    },
    {
      icon: Users,
      title: "Community Engagement",
      description: "Built-in communication tools, success stories sharing, and gamification to motivate sustainable participation."
    },
    {
      icon: Leaf,
      title: "Sustainability Metrics",
      description: "Track environmental impact including CO2 saved, waste diverted, and meals provided to showcase real-world difference."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-accent/5 to-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="inline-block px-4 py-2 bg-accent/50 rounded-full text-sm font-medium text-accent-foreground mb-4">
              🌍 Solving Global Food Waste & Hunger
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight">
              Transform{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                Surplus
              </span>
              <br />
              Into{" "}
              <span className="bg-gradient-to-r from-secondary via-primary to-secondary bg-clip-text text-transparent">
                Sustenance
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Every day, tons of edible food goes to waste while millions go hungry. 
              We bridge this gap with smart technology, connecting surplus with need.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button variant="hero" size="lg" className="text-lg">
                Get Started
              </Button>
              <Button variant="warm" size="lg" className="text-lg">
                Learn More
              </Button>
            </div>

            {/* Impact Stats */}
            <div className="grid grid-cols-3 gap-6 pt-12 max-w-2xl mx-auto">
              <div className="space-y-1">
                <div className="text-3xl md:text-4xl font-heading font-bold text-primary">1.3B</div>
                <div className="text-sm text-muted-foreground">Tons wasted yearly</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl md:text-4xl font-heading font-bold text-secondary">828M</div>
                <div className="text-sm text-muted-foreground">People hungry</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl md:text-4xl font-heading font-bold text-primary">33%</div>
                <div className="text-sm text-muted-foreground">Food goes to waste</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Names Section */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-heading font-bold">
              Brandable Platform Names
            </h2>
            <p className="text-lg text-muted-foreground">
              Modern, memorable names that reflect sustainability, technology, and community impact
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {brandNames.map((brand, index) => (
              <div
                key={brand.name}
                className="animate-in fade-in slide-in-from-bottom-4 duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <BrandCard {...brand} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Roles Section */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url(${technologyNetwork})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-heading font-bold">
              How the Platform Functions
            </h2>
            <p className="text-lg text-muted-foreground">
              Four interconnected roles working together to eliminate food waste and fight hunger
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {roles.map((role, index) => (
              <div
                key={role.title}
                className="animate-in fade-in zoom-in-95 duration-700"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <RoleCard {...role} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-32 relative">
        <div 
          className="absolute right-0 top-1/4 w-1/3 h-1/2 opacity-10"
          style={{
            backgroundImage: `url(${logisticsTracking})`,
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />
        <div 
          className="absolute left-0 bottom-1/4 w-1/3 h-1/2 opacity-10"
          style={{
            backgroundImage: `url(${analyticsDashboard})`,
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />
        <div className="relative container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-heading font-bold">
              Platform Features
            </h2>
            <p className="text-lg text-muted-foreground">
              Powerful tools designed for efficiency, transparency, and maximum social impact
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="animate-in fade-in slide-in-from-left-4 duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <FeatureCard {...feature} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-r from-primary via-primary/90 to-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8 text-primary-foreground">
            <h2 className="text-4xl md:text-5xl font-heading font-bold">
              Join the Movement
            </h2>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed">
              Be part of the solution. Whether you're a business with surplus, 
              an organization serving communities, or want to support the cause—
              together we can create a sustainable future where no food goes to waste 
              and no one goes hungry.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg bg-primary-foreground/10 border-primary-foreground/30 hover:bg-primary-foreground/20 text-primary-foreground"
              >
                Register as Donor
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="text-lg bg-primary-foreground/10 border-primary-foreground/30 hover:bg-primary-foreground/20 text-primary-foreground"
              >
                Register as Recipient
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4">
            <p className="text-sm text-muted-foreground">
              Built with ❤️ to eliminate food waste and fight hunger globally
            </p>
            <p className="text-xs text-muted-foreground">
              © 2025 Food Resource Optimization Platform. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
