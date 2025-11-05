import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatsCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  trend?: string;
  variant?: "default" | "success" | "destructive";
}

export function StatsCard({ title, value, icon: Icon, trend, variant = "default" }: StatsCardProps) {
  const variantClasses = {
    default: "from-primary/10 to-primary/5 border-primary/20",
    success: "from-success/10 to-success/5 border-success/20",
    destructive: "from-destructive/10 to-destructive/5 border-destructive/20",
  };

  const iconClasses = {
    default: "text-primary",
    success: "text-success",
    destructive: "text-destructive",
  };

  return (
    <Card className={`p-6 bg-gradient-to-br ${variantClasses[variant]} border backdrop-blur-sm hover:shadow-glow transition-all duration-300`}>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold">{value}</p>
          {trend && (
            <p className="text-xs text-muted-foreground">{trend}</p>
          )}
        </div>
        <div className={`p-3 rounded-xl bg-background/50 ${iconClasses[variant]}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </Card>
  );
}
