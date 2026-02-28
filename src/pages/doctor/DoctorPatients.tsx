import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { patients, medicalHistory } from "@/data/mockData";
import { Search, X } from "lucide-react";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/doctor" },
  { icon: "📅", label: "My Appointments", path: "/doctor/appointments" },
  { icon: "👥", label: "My Patients", path: "/doctor/patients" },
  { icon: "💊", label: "Write Prescription", path: "/doctor/prescription" },
  { icon: "🤖", label: "AI Assistant", path: "/doctor/ai" },
  { icon: "📈", label: "My Stats", path: "/doctor/stats" },
];

const DoctorPatients = () => {
  const [search, setSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<typeof patients[0] | null>(null);

  const filtered = patients.filter(p => p.name.toLowerCase().includes(search.toLowerCase())).slice(0, 10);
  const history = medicalHistory.filter(h => h.patientId === selectedPatient?.id);

  return (
    <DashboardLayout role="doctor" navItems={navItems} userName="Dr. Aryan Malik">
      <div className="space-y-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search patients..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none" />
        </div>

        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Patient</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase hidden md:table-cell">Age</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase hidden md:table-cell">Blood Group</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Last Visit</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                        {p.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.gender}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-foreground hidden md:table-cell">{p.age}</td>
                  <td className="px-6 py-4 text-sm text-foreground hidden md:table-cell">{p.bloodGroup}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{p.lastVisit}</td>
                  <td className="px-6 py-4">
                    <button onClick={() => setSelectedPatient(p)}
                      className="text-sm text-primary hover:underline font-medium">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedPatient && (
        <div className="fixed inset-0 bg-foreground/50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedPatient(null)}>
          <div className="bg-card rounded-2xl border border-border p-6 w-full max-w-3xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-lg font-bold text-primary">
                  {selectedPatient.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{selectedPatient.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedPatient.age} yrs · {selectedPatient.gender} · {selectedPatient.bloodGroup}</p>
                </div>
              </div>
              <button onClick={() => setSelectedPatient(null)} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="bg-muted/50 rounded-xl p-4">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Contact Info</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="text-muted-foreground">Phone:</span> <span className="text-foreground">{selectedPatient.phone}</span></p>
                    <p><span className="text-muted-foreground">Email:</span> <span className="text-foreground">{selectedPatient.email}</span></p>
                    <p><span className="text-muted-foreground">Address:</span> <span className="text-foreground">{selectedPatient.address}</span></p>
                  </div>
                </div>
                <div className="bg-muted/50 rounded-xl p-4">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Medical Info</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="text-muted-foreground">Blood Group:</span> <span className="text-foreground">{selectedPatient.bloodGroup}</span></p>
                    <p><span className="text-muted-foreground">Allergies:</span> <span className="text-foreground">{selectedPatient.allergies}</span></p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-foreground mb-4">Medical History</h4>
                <div className="relative pl-6 space-y-6">
                  <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-border" />
                  {history.length > 0 ? history.map(h => (
                    <div key={h.id} className="relative">
                      <div className={`absolute -left-4 top-1 w-3 h-3 rounded-full border-2 border-card ${
                        h.color === "blue" ? "bg-primary" : h.color === "green" ? "bg-secondary" : "bg-warning"
                      }`} />
                      <div>
                        <p className="text-xs text-muted-foreground">{h.date}</p>
                        <p className="text-sm font-medium text-foreground capitalize">{h.type}</p>
                        <p className="text-sm text-muted-foreground">{h.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">{h.doctor}</p>
                      </div>
                    </div>
                  )) : (
                    <p className="text-sm text-muted-foreground">No medical history available.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default DoctorPatients;
