import DashboardLayout from "@/components/layout/DashboardLayout";
import StatusBadge from "@/components/StatusBadge";
import { appointments } from "@/data/mockData";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/patient" },
  { icon: "👤", label: "My Profile", path: "/patient/profile" },
  { icon: "📅", label: "My Appointments", path: "/patient/appointments" },
  { icon: "💊", label: "My Prescriptions", path: "/patient/prescriptions" },
  { icon: "🤖", label: "AI Explanation", path: "/patient/ai" },
];

const myAppts = appointments.filter(a => a.patientId === 1);

const PatientAppointments = () => (
  <DashboardLayout role="patient" navItems={navItems} userName="Ahmed Ali">
    <div className="max-w-2xl mx-auto space-y-4">
      {myAppts.map(a => (
        <div key={a.id} className={`bg-card rounded-xl border p-5 transition-shadow hover:shadow-md ${
          a.status === "Confirmed" || a.status === "Pending" ? "border-primary/20" : "border-border"
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-foreground">{a.doctorName}</p>
              <p className="text-xs text-muted-foreground mt-1">{a.date} at {a.time}</p>
              <p className="text-xs text-muted-foreground">{a.reason}</p>
            </div>
            <StatusBadge status={a.status} />
          </div>
        </div>
      ))}
    </div>
  </DashboardLayout>
);

export default PatientAppointments;
