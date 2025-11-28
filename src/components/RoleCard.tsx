import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface RoleCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: "primary" | "secondary" | "accent" | "muted";
}

export const RoleCard = ({ icon: Icon, title, description, color }: RoleCardProps) => {
  const colorClasses = {
    primary: "bg-primary/10 border-primary/30 text-primary",
    secondary: "bg-secondary/10 border-secondary/30 text-secondary",
    accent: "bg-accent/30 border-accent text-accent-foreground",
    muted: "bg-muted border-muted-foreground/20 text-muted-foreground",
  };

  return (
    <Card className="p-6 text-center hover:shadow-lg transition-all duration-300 hover:scale-105 bg-card border-border">
      <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${colorClasses[color]}`}>
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-xl font-heading font-bold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </Card>
  );
};
