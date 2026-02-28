import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatusBadge from "@/components/StatusBadge";
import { appointments } from "@/data/mockData";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/doctor" },
  { icon: "📅", label: "My Appointments", path: "/doctor/appointments" },
  { icon: "👥", label: "My Patients", path: "/doctor/patients" },
  { icon: "💊", label: "Write Prescription", path: "/doctor/prescription" },
  { icon: "🤖", label: "AI Assistant", path: "/doctor/ai" },
  { icon: "📈", label: "My Stats", path: "/doctor/stats" },
];

const tabs = ["All", "Today", "Pending", "Completed"];

const DoctorAppointments = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filtered = appointments.filter(a => {
    if (activeTab === "Today") return a.date === "2026-02-28";
    if (activeTab === "Pending") return a.status === "Pending";
    if (activeTab === "Completed") return a.status === "Completed";
    return true;
  });

  return (
    <DashboardLayout role="doctor" navItems={navItems} userName="Dr. Aryan Malik">
      <div className="space-y-6">
        <div className="flex gap-2 flex-wrap">
          {tabs.map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === t ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}>
              {t}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(a => (
            <div key={a.id} className="bg-card rounded-xl border border-border p-5 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                  {a.patientName.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">{a.patientName}</p>
                  <p className="text-xs text-muted-foreground">{a.reason}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-xs text-muted-foreground">
                  <span>{a.date}</span> · <span>{a.time}</span>
                </div>
                <StatusBadge status={a.status} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DoctorAppointments;
