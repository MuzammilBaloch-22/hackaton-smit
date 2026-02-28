import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { prescriptions, patients } from "@/data/mockData";
import { X, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/patient" },
  { icon: "👤", label: "My Profile", path: "/patient/profile" },
  { icon: "📅", label: "My Appointments", path: "/patient/appointments" },
  { icon: "💊", label: "My Prescriptions", path: "/patient/prescriptions" },
  { icon: "🤖", label: "AI Explanation", path: "/patient/ai" },
];

const myRx = prescriptions.filter(p => p.patientId === 1);
const patient = patients[0];

const PatientPrescriptions = () => {
  const [selected, setSelected] = useState<typeof prescriptions[0] | null>(null);
  const { toast } = useToast();

  const downloadPDF = (rx: typeof prescriptions[0]) => {
    const doc = new jsPDF();
    doc.setFontSize(20); doc.setTextColor(30, 64, 175); doc.text("MediCore", 14, 20);
    doc.setFontSize(10); doc.setTextColor(100); doc.text("Clinic Management System", 14, 27);
    doc.setDrawColor(30, 64, 175); doc.line(14, 30, 196, 30);
    doc.setFontSize(16); doc.setTextColor(0); doc.text("Prescription", 14, 42);
    doc.setFontSize(10); doc.setTextColor(80);
    doc.text(`Doctor: ${rx.doctorName} | ${rx.doctorSpecialization}`, 14, 52);
    doc.text(`Patient: ${rx.patientName} | Age: ${patient.age} | Gender: ${patient.gender}`, 14, 58);
    doc.text(`Date: ${rx.date}`, 14, 64);
    doc.text(`Prescription #RX-${1000 + rx.id}`, 14, 70);
    autoTable(doc, {
      startY: 78,
      head: [["Medicine", "Dosage", "Frequency", "Duration"]],
      body: rx.medicines.map(m => [m.name, m.dosage, m.frequency, m.duration]),
      headStyles: { fillColor: [30, 64, 175] },
    });
    const finalY = (doc as any).lastAutoTable.finalY + 10;
    doc.text("Special Instructions:", 14, finalY);
    doc.setTextColor(80); doc.text(rx.instructions, 14, finalY + 7, { maxWidth: 180 });
    doc.setFontSize(8); doc.setTextColor(150); doc.text("MediCore Clinic Management System", 14, 285);
    doc.save(`prescription-${rx.id}.pdf`);
    toast({ title: "PDF Downloaded!" });
  };

  return (
    <DashboardLayout role="patient" navItems={navItems} userName="Ahmed Ali">
      <div className="max-w-2xl mx-auto space-y-4">
        {myRx.map(rx => (
          <div key={rx.id} className="bg-card rounded-xl border border-border p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm font-semibold text-foreground">{rx.doctorName}</p>
                <p className="text-xs text-muted-foreground">{rx.date} · {rx.doctorSpecialization}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setSelected(rx)} className="text-xs text-primary hover:underline font-medium">View Full</button>
                <button onClick={() => downloadPDF(rx)} className="text-xs text-primary hover:underline font-medium flex items-center gap-1">
                  <Download className="w-3 h-3" /> PDF
                </button>
              </div>
            </div>
            {rx.medicines.slice(0, 2).map((m, i) => (
              <p key={i} className="text-sm text-muted-foreground">• {m.name} {m.dosage} — {m.frequency}</p>
            ))}
            {rx.medicines.length > 2 && <p className="text-xs text-muted-foreground mt-1">+{rx.medicines.length - 2} more</p>}
          </div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 bg-foreground/50 flex items-center justify-center z-50 p-4" onClick={() => setSelected(null)}>
          <div className="bg-card rounded-2xl border border-border p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold text-foreground">Prescription Details</h3>
                <p className="text-sm text-muted-foreground">{selected.doctorName} · {selected.date}</p>
              </div>
              <button onClick={() => setSelected(null)}><X className="w-5 h-5 text-muted-foreground" /></button>
            </div>
            <div className="space-y-3 mb-4">
              {selected.medicines.map((m, i) => (
                <div key={i} className="bg-muted/50 rounded-lg p-3">
                  <p className="text-sm font-medium text-foreground">{m.name}</p>
                  <p className="text-xs text-muted-foreground">{m.dosage} · {m.frequency} · {m.duration}</p>
                </div>
              ))}
            </div>
            <div className="bg-muted/50 rounded-lg p-3">
              <p className="text-xs font-semibold text-foreground mb-1">Instructions</p>
              <p className="text-xs text-muted-foreground">{selected.instructions}</p>
            </div>
            <button onClick={() => { downloadPDF(selected); setSelected(null); }}
              className="mt-4 w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 flex items-center justify-center gap-2">
              <Download className="w-4 h-4" /> Download PDF
            </button>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default PatientPrescriptions;
