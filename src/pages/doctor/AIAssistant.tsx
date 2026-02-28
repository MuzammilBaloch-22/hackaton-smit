import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Bot, AlertTriangle, CheckCircle } from "lucide-react";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/doctor" },
  { icon: "📅", label: "My Appointments", path: "/doctor/appointments" },
  { icon: "👥", label: "My Patients", path: "/doctor/patients" },
  { icon: "💊", label: "Write Prescription", path: "/doctor/prescription" },
  { icon: "🤖", label: "AI Assistant", path: "/doctor/ai" },
  { icon: "📈", label: "My Stats", path: "/doctor/stats" },
];

const AIAssistant = () => {
  const [tab, setTab] = useState<"symptom" | "explainer">("symptom");
  const [symptoms, setSymptoms] = useState<string[]>(["Fever", "Headache"]);
  const [symInput, setSymInput] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [showExplain, setShowExplain] = useState(false);

  const addSymptom = () => {
    if (symInput.trim() && !symptoms.includes(symInput.trim())) {
      setSymptoms([...symptoms, symInput.trim()]);
      setSymInput("");
    }
  };

  return (
    <DashboardLayout role="doctor" navItems={navItems} userName="Dr. Aryan Malik">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex gap-2">
          <button onClick={() => setTab("symptom")}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-colors ${tab === "symptom" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}>
            🔍 Symptom Checker
          </button>
          <button onClick={() => setTab("explainer")}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-colors ${tab === "explainer" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}>
            💊 Prescription Explainer
          </button>
        </div>

        {tab === "symptom" ? (
          <div className="bg-card rounded-xl border border-border p-6 space-y-5">
            <div className="flex items-center gap-2 text-primary">
              <Bot className="w-5 h-5" />
              <h3 className="font-semibold text-foreground">AI Symptom Checker</h3>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Symptoms</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {symptoms.map(s => (
                  <span key={s} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium flex items-center gap-1">
                    {s}
                    <button onClick={() => setSymptoms(symptoms.filter(x => x !== s))} className="ml-1 text-primary/60 hover:text-primary">×</button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input value={symInput} onChange={e => setSymInput(e.target.value)} placeholder="Type symptom and press Enter"
                  onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addSymptom())}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none" />
                <button onClick={addSymptom} className="px-4 py-2.5 rounded-xl bg-muted text-foreground text-sm font-medium hover:bg-muted/80">Add</button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Patient Age</label>
                <input type="number" defaultValue={35} className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Gender</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none">
                  <option>Male</option><option>Female</option><option>Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Medical History</label>
              <textarea rows={2} defaultValue="No significant medical history" className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none resize-none" />
            </div>

            <button onClick={() => setShowResult(true)}
              className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
              <Bot className="w-4 h-4" /> Analyze with AI
            </button>

            {showResult && (
              <div className="bg-muted/50 rounded-xl p-5 space-y-4 animate-slide-up">
                <h4 className="font-semibold text-foreground flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-secondary" /> AI Analysis Results
                </h4>
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Possible Conditions</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Viral Fever (High probability)</li>
                    <li>• Influenza (Moderate probability)</li>
                    <li>• Dengue Fever (Low probability)</li>
                  </ul>
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-foreground">Risk Level:</p>
                  <span className="status-pending flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> Moderate</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Suggested Tests</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Complete Blood Count (CBC)</li>
                    <li>• Dengue NS1 Antigen Test</li>
                    <li>• Liver Function Test (LFT)</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-card rounded-xl border border-border p-6 space-y-5">
            <div className="flex items-center gap-2 text-primary">
              <Bot className="w-5 h-5" />
              <h3 className="font-semibold text-foreground">Prescription Explainer</h3>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Select Prescription</label>
              <select className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none">
                <option>RX-1001 — Ahmed Ali — Feb 28, 2026</option>
                <option>RX-1002 — Fatima Khan — Feb 27, 2026</option>
              </select>
            </div>
            <button onClick={() => setShowExplain(true)}
              className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
              Explain Prescription
            </button>
            {showExplain && (
              <div className="bg-muted/50 rounded-xl p-5 space-y-3 animate-slide-up">
                <h4 className="font-semibold text-foreground">Plain Language Explanation</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong>Paracetamol 500mg</strong> — This is a common pain reliever and fever reducer. Take it 3 times a day after meals for 5 days. It helps bring down body temperature and relieve mild pain.
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong>Amoxicillin 250mg</strong> — This is an antibiotic used to fight bacterial infections. Take it twice daily for 7 days. Complete the full course even if you feel better.
                </p>
                <div className="bg-card rounded-lg p-3 border border-border">
                  <p className="text-xs font-semibold text-foreground mb-1">⚠️ Important Notes</p>
                  <p className="text-xs text-muted-foreground">Do not skip antibiotic doses. Avoid alcohol. Drink plenty of fluids and rest.</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AIAssistant;
