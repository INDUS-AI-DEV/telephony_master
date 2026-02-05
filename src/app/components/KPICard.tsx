import { Phone, TrendingUp, TrendingDown, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface KPICardProps {
  title: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon: React.ReactNode;
}

export function KPICard({ title, value, change, trend, icon }: KPICardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className="text-muted-foreground/70">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {change && (
          <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            {trend === "up" && <TrendingUp className="h-3 w-3 text-emerald-600" />}
            {trend === "down" && <TrendingDown className="h-3 w-3 text-rose-600" />}
            <span className={trend === "up" ? "text-emerald-600" : trend === "down" ? "text-rose-600" : ""}>
              {change}
            </span>
            <span>vs yesterday</span>
          </p>
        )}
      </CardContent>
    </Card>
  );
}
