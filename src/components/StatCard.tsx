import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
  trend?: { value: string; positive: boolean };
  color?: "blue" | "green" | "orange" | "purple";
}

const colorMap = {
  blue: "bg-blue-50 text-blue-600",
  green: "bg-emerald-50 text-emerald-600",
  orange: "bg-amber-50 text-amber-600",
  purple: "bg-indigo-50 text-indigo-600",
};

const StatCard = ({ title, value, icon, trend, color = "blue" }: StatCardProps) => (
  <div className="stat-card">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm text-muted-foreground font-medium">{title}</p>
        <p className="text-2xl font-bold text-foreground mt-1">{value}</p>
        {trend && (
          <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${trend.positive ? "text-emerald-600" : "text-destructive"}`}>
            {trend.positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {trend.value}
          </div>
        )}
      </div>
      <div className={`w-12 h-12 rounded-xl ${colorMap[color]} flex items-center justify-center text-xl`}>
        {icon}
      </div>
    </div>
  </div>
);

export default StatCard;
