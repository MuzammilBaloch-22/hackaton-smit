import DashboardLayout from "@/components/layout/DashboardLayout";
import StatusBadge from "@/components/StatusBadge";
import { appointments, prescriptions } from "@/data/mockData";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/patient" },
  { icon: "👤", label: "My Profile", path: "/patient/profile" },
  { icon: "📅", label: "My Appointments", path: "/patient/appointments" },
  { icon: "💊", label: "My Prescriptions", path: "/patient/prescriptions" },
  { icon: "🤖", label: "AI Explanation", path: "/patient/ai" },
];

const nextAppt = appointments.find(a => a.patientId === 1 && a.status === "Confirmed");
const lastRx = prescriptions.find(p => p.patientId === 1);

const PatientDashboard = () => {
  const { user } = useAuth();
  const firstName = user?.full_name?.split(' ')[0] || 'Patient';
  
  return (
    <DashboardLayout role="patient" navItems={navItems} userName={user?.full_name || "Patient"}>
      <div className="space-y-6">
        <div className="bg-card rounded-xl border border-border p-6">
          <h2 className="text-xl font-bold text-foreground">Good Morning, {firstName}! 👋</h2>
          <p className="text-muted-foreground mt-1">Here's your health overview for today</p>
        </div>

      <div className="grid md:grid-cols-2 gap-6">
        {nextAppt && (
          <div className="bg-primary/5 rounded-xl border border-primary/20 p-6">
            <h3 className="text-sm font-semibold text-primary mb-3">📅 Next Appointment</h3>
            <p className="text-lg font-bold text-foreground">{nextAppt.doctorName}</p>
            <p className="text-sm text-muted-foreground mt-1">{nextAppt.date} at {nextAppt.time}</p>
            <p className="text-sm text-muted-foreground">{nextAppt.reason}</p>
            <StatusBadge status={nextAppt.status} />
          </div>
        )}
        {lastRx && (
          <div className="bg-card rounded-xl border border-border p-6">
            <h3 className="text-sm font-semibold text-foreground mb-3">💊 Latest Prescription</h3>
            <p className="text-sm font-medium text-foreground">{lastRx.doctorName}</p>
            <p className="text-xs text-muted-foreground mb-2">{lastRx.date}</p>
            {lastRx.medicines.slice(0, 2).map((m, i) => (
              <p key={i} className="text-sm text-muted-foreground">• {m.name} {m.dosage} — {m.frequency}</p>
            ))}
          </div>
        )}
      </div>

      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="text-sm font-semibold text-foreground mb-3">💡 Health Tip of the Day</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Stay hydrated! Drinking at least 8 glasses of water daily helps maintain kidney function, improves skin health, and boosts energy levels. 
          Regular hydration also helps regulate body temperature and aids digestion.
        </p>
      </div>
    </div>
  </DashboardLayout>
  );
};

export default PatientDashboard;
