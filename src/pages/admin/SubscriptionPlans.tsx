import DashboardLayout from "@/components/layout/DashboardLayout";
import { Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/admin" },
  { icon: "👨‍⚕️", label: "Manage Doctors", path: "/admin/doctors" },
  { icon: "👤", label: "Manage Receptionists", path: "/admin/receptionists" },
  { icon: "📊", label: "Analytics", path: "/admin/analytics" },
  { icon: "💳", label: "Subscription Plans", path: "/admin/subscriptions" },
  { icon: "⚙️", label: "Settings", path: "/admin/settings" },
];

const SubscriptionPlans = () => {
  const { toast } = useToast();

  return (
    <DashboardLayout role="admin" navItems={navItems} userName="Admin User">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-foreground">Choose Your Plan</h2>
          <p className="text-muted-foreground mt-2">Scale your clinic with the right features</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-card rounded-2xl border border-border p-8 relative">
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-bold">CURRENT</div>
            <h3 className="text-xl font-bold text-foreground">Free</h3>
            <p className="text-3xl font-extrabold text-foreground mt-4">$0<span className="text-base font-normal text-muted-foreground">/mo</span></p>
            <ul className="mt-6 space-y-3">
              {["Up to 20 patients", "Basic analytics", "No AI features", "Single user access"].map(f => (
                <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-secondary" />{f}
                </li>
              ))}
            </ul>
            <button disabled className="mt-8 w-full py-3 rounded-xl border-2 border-border text-muted-foreground font-semibold cursor-not-allowed">
              Current Plan
            </button>
          </div>
          <div className="bg-card rounded-2xl border-2 border-primary p-8 relative">
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold">RECOMMENDED</div>
            <h3 className="text-xl font-bold text-foreground">Pro</h3>
            <p className="text-3xl font-extrabold text-foreground mt-4">$29<span className="text-base font-normal text-muted-foreground">/mo</span></p>
            <ul className="mt-6 space-y-3">
              {["Unlimited patients", "AI-powered features", "Advanced analytics", "Multi-role access", "Priority support", "PDF prescriptions"].map(f => (
                <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-secondary" />{f}
                </li>
              ))}
            </ul>
            <button onClick={() => toast({ title: "🎉 Upgraded to Pro!", description: "You now have access to all premium features." })}
              className="mt-8 w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
              Upgrade to Pro
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SubscriptionPlans;
