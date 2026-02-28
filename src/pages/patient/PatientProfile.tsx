import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { patients } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/patient" },
  { icon: "👤", label: "My Profile", path: "/patient/profile" },
  { icon: "📅", label: "My Appointments", path: "/patient/appointments" },
  { icon: "💊", label: "My Prescriptions", path: "/patient/prescriptions" },
  { icon: "🤖", label: "AI Explanation", path: "/patient/ai" },
];

const patient = patients[0];

const PatientProfile = () => {
  const [editing, setEditing] = useState(false);
  const { toast } = useToast();

  return (
    <DashboardLayout role="patient" navItems={navItems} userName="Ahmed Ali">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="bg-card rounded-xl border border-border p-6 text-center">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary mx-auto mb-4">
            AA
          </div>
          <h2 className="text-xl font-bold text-foreground">{patient.name}</h2>
          <p className="text-muted-foreground">{patient.age} years · {patient.gender}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="text-sm font-semibold text-foreground mb-3">Personal Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Name</span><span className="text-foreground">{patient.name}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Age</span><span className="text-foreground">{patient.age}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Gender</span><span className="text-foreground">{patient.gender}</span></div>
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="text-sm font-semibold text-foreground mb-3">Contact Info</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Phone</span><span className="text-foreground">{patient.phone}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Email</span><span className="text-foreground">{patient.email}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Address</span><span className="text-foreground text-right">{patient.address}</span></div>
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border p-5 md:col-span-2">
            <h3 className="text-sm font-semibold text-foreground mb-3">Medical Info</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Blood Group</span><span className="text-foreground">{patient.bloodGroup}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Allergies</span><span className="text-foreground">{patient.allergies}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Emergency Contact</span><span className="text-foreground">{patient.emergencyContact} ({patient.emergencyRelation})</span></div>
            </div>
          </div>
        </div>

        <button onClick={() => { setEditing(!editing); if (editing) toast({ title: "Profile updated!" }); }}
          className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
          {editing ? "Save Changes" : "Edit Profile"}
        </button>
      </div>
    </DashboardLayout>
  );
};

export default PatientProfile;
