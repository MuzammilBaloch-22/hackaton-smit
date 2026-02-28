import DashboardLayout from "@/components/layout/DashboardLayout";
import StatusBadge from "@/components/StatusBadge";
import { appointments } from "@/data/mockData";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/receptionist" },
  { icon: "➕", label: "Register Patient", path: "/receptionist/register" },
  { icon: "📅", label: "Book Appointment", path: "/receptionist/book" },
  { icon: "📋", label: "Daily Schedule", path: "/receptionist/schedule" },
  { icon: "👥", label: "Patient List", path: "/receptionist/patients" },
];

const todayAppts = appointments.filter(a => a.date === "2026-02-28").sort((a, b) => a.time.localeCompare(b.time));

const DailySchedule = () => (
  <DashboardLayout role="receptionist" navItems={navItems} userName="Hina Saeed">
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Daily Schedule — Feb 28, 2026</h2>
      </div>
      <div className="relative pl-8 space-y-4">
        <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-border" />
        {todayAppts.map(a => (
          <div key={a.id} className="relative bg-card rounded-xl border border-border p-4 hover:shadow-md transition-shadow">
            <div className={`absolute -left-5 top-5 w-3 h-3 rounded-full border-2 border-card ${
              a.status === "Confirmed" ? "bg-primary" : a.status === "Pending" ? "bg-warning" : a.status === "Completed" ? "bg-secondary" : "bg-destructive"
            }`} />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-mono text-muted-foreground">{a.time}</p>
                <p className="text-sm font-semibold text-foreground mt-1">{a.patientName}</p>
                <p className="text-xs text-muted-foreground">{a.doctorName} · {a.reason}</p>
              </div>
              <StatusBadge status={a.status} />
            </div>
          </div>
        ))}
      </div>
    </div>
  </DashboardLayout>
);

export default DailySchedule;
