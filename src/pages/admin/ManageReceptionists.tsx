import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatusBadge from "@/components/StatusBadge";
import { receptionists } from "@/data/mockData";
import { Search, Plus, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/admin" },
  { icon: "👨‍⚕️", label: "Manage Doctors", path: "/admin/doctors" },
  { icon: "👤", label: "Manage Receptionists", path: "/admin/receptionists" },
  { icon: "📊", label: "Analytics", path: "/admin/analytics" },
  { icon: "💳", label: "Subscription Plans", path: "/admin/subscriptions" },
  { icon: "⚙️", label: "Settings", path: "/admin/settings" },
];

const ManageReceptionists = () => {
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const { toast } = useToast();

  const filtered = receptionists.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <DashboardLayout role="admin" navItems={navItems} userName="Admin User">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search receptionists..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none" />
          </div>
          <button onClick={() => setShowModal(true)}
            className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Receptionist
          </button>
        </div>

        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Name</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Shift</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">Patients Registered</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(r => (
                  <tr key={r.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-secondary/10 flex items-center justify-center text-xs font-bold text-secondary">
                          {r.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{r.name}</p>
                          <p className="text-xs text-muted-foreground">{r.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">{r.shift}</td>
                    <td className="px-6 py-4 text-sm text-foreground hidden md:table-cell">{r.patientsRegistered}</td>
                    <td className="px-6 py-4"><StatusBadge status={r.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-foreground/50 flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
          <div className="bg-card rounded-2xl border border-border p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-lg font-semibold text-foreground">Add New Receptionist</h3>
              <button onClick={() => setShowModal(false)} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
            </div>
            <form className="space-y-4" onSubmit={e => { e.preventDefault(); setShowModal(false); toast({ title: "Receptionist added successfully!" }); }}>
              {[{ l: "Full Name", p: "Full name" }, { l: "Email", p: "email@medicore.com", t: "email" }, { l: "Phone", p: "0300-XXXXXXX" }, { l: "Shift", p: "Morning / Evening / Night" }].map(f => (
                <div key={f.l}>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">{f.l}</label>
                  <input type={f.t || "text"} placeholder={f.p} required
                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none" />
                </div>
              ))}
              <button type="submit" className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
                Add Receptionist
              </button>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default ManageReceptionists;
