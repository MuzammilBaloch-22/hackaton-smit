import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/receptionist" },
  { icon: "➕", label: "Register Patient", path: "/receptionist/register" },
  { icon: "📅", label: "Book Appointment", path: "/receptionist/book" },
  { icon: "📋", label: "Daily Schedule", path: "/receptionist/schedule" },
  { icon: "👥", label: "Patient List", path: "/receptionist/patients" },
];

const RegisterPatient = () => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ title: "Patient registered successfully!", description: "New patient record has been created." });
    }, 1200);
  };

  return (
    <DashboardLayout role="receptionist" navItems={navItems} userName="Hina Saeed">
      <div className="max-w-2xl mx-auto">
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-6">Register New Patient</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs text-primary font-bold">1</span>
                Personal Information
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { l: "Full Name", p: "Ahmed Ali" },
                  { l: "Age", p: "35", t: "number" },
                ].map(f => (
                  <div key={f.l}>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">{f.l}</label>
                    <input type={f.t || "text"} placeholder={f.p} required
                      className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none" />
                  </div>
                ))}
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Gender</label>
                  <select required className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none">
                    <option value="">Select</option><option>Male</option><option>Female</option><option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Blood Group</label>
                  <select required className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none">
                    <option value="">Select</option>{["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs text-primary font-bold">2</span>
                Contact Information
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Phone</label>
                  <input placeholder="0300-XXXXXXX" required className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
                  <input type="email" placeholder="email@example.com" className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none" />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Address</label>
                  <input placeholder="Full address" required className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none" />
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs text-primary font-bold">3</span>
                Emergency Contact
              </h4>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Name</label>
                  <input placeholder="Contact name" required className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Phone</label>
                  <input placeholder="0300-XXXXXXX" required className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Relation</label>
                  <input placeholder="Brother, Sister..." required className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none" />
                </div>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Registering...</> : "Register Patient"}
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default RegisterPatient;
