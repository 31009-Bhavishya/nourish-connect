import { Card } from "@/components/ui/card";

interface BrandCardProps {
  name: string;
  tagline: string;
  description: string;
}

export const BrandCard = ({ name, tagline, description }: BrandCardProps) => {
  return (
    <Card className="p-6 hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/50 bg-card/50 backdrop-blur">
      <div className="space-y-3">
        <h3 className="text-2xl font-heading font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          {name}
        </h3>
        <p className="text-lg font-medium text-secondary italic">"{tagline}"</p>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </Card>
  );
};
