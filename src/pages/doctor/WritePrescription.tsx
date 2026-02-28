import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { patients } from "@/data/mockData";
import { Plus, X, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/doctor" },
  { icon: "📅", label: "My Appointments", path: "/doctor/appointments" },
  { icon: "👥", label: "My Patients", path: "/doctor/patients" },
  { icon: "💊", label: "Write Prescription", path: "/doctor/prescription" },
  { icon: "🤖", label: "AI Assistant", path: "/doctor/ai" },
  { icon: "📈", label: "My Stats", path: "/doctor/stats" },
];

interface Medicine { name: string; dosage: string; frequency: string; duration: string; }

const WritePrescription = () => {
  const [selectedPatient, setSelectedPatient] = useState("");
  const [medicines, setMedicines] = useState<Medicine[]>([{ name: "Paracetamol", dosage: "500mg", frequency: "3x daily", duration: "5 days" }]);
  const [instructions, setInstructions] = useState("Take medicines after meals. Drink plenty of water.");
  const { toast } = useToast();

  const addMedicine = () => setMedicines([...medicines, { name: "", dosage: "", frequency: "", duration: "" }]);
  const removeMedicine = (i: number) => setMedicines(medicines.filter((_, idx) => idx !== i));
  const updateMedicine = (i: number, field: keyof Medicine, value: string) => {
    const updated = [...medicines];
    updated[i][field] = value;
    setMedicines(updated);
  };

  const patient = patients.find(p => p.name === selectedPatient);

  const generatePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.setTextColor(30, 64, 175);
    doc.text("MediCore", 14, 20);
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text("Clinic Management System", 14, 27);
    doc.setDrawColor(30, 64, 175);
    doc.line(14, 30, 196, 30);

    doc.setFontSize(16);
    doc.setTextColor(0);
    doc.text("Prescription", 14, 42);

    doc.setFontSize(10);
    doc.setTextColor(80);
    doc.text(`Doctor: Dr. Aryan Malik | Cardiologist`, 14, 52);
    doc.text(`Patient: ${selectedPatient || "N/A"} | Age: ${patient?.age || "N/A"} | Gender: ${patient?.gender || "N/A"}`, 14, 58);
    doc.text(`Date: Feb 28, 2026`, 14, 64);
    doc.text(`Prescription #RX-${Math.floor(Math.random() * 9000) + 1000}`, 14, 70);

    autoTable(doc, {
      startY: 78,
      head: [["Medicine", "Dosage", "Frequency", "Duration"]],
      body: medicines.map(m => [m.name, m.dosage, m.frequency, m.duration]),
      headStyles: { fillColor: [30, 64, 175] },
      styles: { fontSize: 10 },
    });

    const finalY = (doc as any).lastAutoTable.finalY + 10;
    doc.setFontSize(10);
    doc.setTextColor(0);
    doc.text("Special Instructions:", 14, finalY);
    doc.setTextColor(80);
    doc.text(instructions, 14, finalY + 7, { maxWidth: 180 });

    doc.setTextColor(80);
    doc.text("____________________________", 14, finalY + 40);
    doc.text("Dr. Aryan Malik", 14, finalY + 47);
    doc.text("Cardiologist | MediCore", 14, finalY + 53);

    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text("MediCore Clinic Management System — Generated Prescription", 14, 285);

    doc.save(`prescription-${selectedPatient || "patient"}.pdf`);
    toast({ title: "PDF Generated!", description: "Prescription downloaded successfully." });
  };

  return (
    <DashboardLayout role="doctor" navItems={navItems} userName="Dr. Aryan Malik">
      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-card rounded-xl border border-border p-6">
            <h3 className="text-base font-semibold text-foreground mb-4">Write Prescription</h3>
            <div className="mb-4">
              <label className="text-sm font-medium text-foreground mb-1.5 block">Select Patient</label>
              <select value={selectedPatient} onChange={e => setSelectedPatient(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none">
                <option value="">Choose a patient...</option>
                {patients.slice(0, 10).map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
              </select>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-foreground">Medicines</label>
                <button onClick={addMedicine} className="text-sm text-primary hover:underline flex items-center gap-1">
                  <Plus className="w-3 h-3" /> Add Medicine
                </button>
              </div>
              <div className="space-y-3">
                {medicines.map((m, i) => (
                  <div key={i} className="grid grid-cols-4 gap-2 items-end">
                    <input value={m.name} onChange={e => updateMedicine(i, "name", e.target.value)} placeholder="Medicine"
                      className="px-3 py-2 rounded-lg border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none" />
                    <input value={m.dosage} onChange={e => updateMedicine(i, "dosage", e.target.value)} placeholder="Dosage"
                      className="px-3 py-2 rounded-lg border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none" />
                    <input value={m.frequency} onChange={e => updateMedicine(i, "frequency", e.target.value)} placeholder="Frequency"
                      className="px-3 py-2 rounded-lg border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none" />
                    <div className="flex gap-2">
                      <input value={m.duration} onChange={e => updateMedicine(i, "duration", e.target.value)} placeholder="Duration"
                        className="flex-1 px-3 py-2 rounded-lg border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none" />
                      {medicines.length > 1 && (
                        <button onClick={() => removeMedicine(i)} className="text-destructive hover:bg-destructive/10 p-2 rounded-lg">
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="text-sm font-medium text-foreground mb-1.5 block">Special Instructions</label>
              <textarea value={instructions} onChange={e => setInstructions(e.target.value)} rows={3}
                className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none resize-none" />
            </div>

            <button onClick={generatePDF}
              className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2">
              <FileText className="w-4 h-4" /> Generate PDF
            </button>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-card rounded-xl border border-border p-6 sticky top-6">
            <h3 className="text-base font-semibold text-foreground mb-4">Preview</h3>
            <div className="bg-muted/50 rounded-xl p-5 space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold text-lg">
                <span>MediCore</span>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs text-muted-foreground">Doctor: Dr. Aryan Malik | Cardiologist</p>
                <p className="text-xs text-muted-foreground">Patient: {selectedPatient || "—"} {patient ? `| ${patient.age} yrs | ${patient.gender}` : ""}</p>
                <p className="text-xs text-muted-foreground">Date: Feb 28, 2026</p>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs font-semibold text-foreground mb-2">Medicines</p>
                {medicines.filter(m => m.name).map((m, i) => (
                  <div key={i} className="text-xs text-muted-foreground mb-1">
                    {i + 1}. {m.name} — {m.dosage} — {m.frequency} — {m.duration}
                  </div>
                ))}
              </div>
              {instructions && (
                <div className="border-t border-border pt-3">
                  <p className="text-xs font-semibold text-foreground mb-1">Instructions</p>
                  <p className="text-xs text-muted-foreground">{instructions}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default WritePrescription;
