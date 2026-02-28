import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { prescriptions } from "@/data/mockData";
import { explainPrescription } from "@/lib/groq";
import { Loader2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/patient" },
  { icon: "👤", label: "My Profile", path: "/patient/profile" },
  { icon: "📅", label: "My Appointments", path: "/patient/appointments" },
  { icon: "💊", label: "My Prescriptions", path: "/patient/prescriptions" },
  { icon: "🤖", label: "AI Explanation", path: "/patient/ai" },
];

const rx = prescriptions[0];

const PatientAI = () => {
  const [aiExplanation, setAiExplanation] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  const generateExplanation = async () => {
    setLoading(true);
    try {
      const explanation = await explainPrescription({
        diagnosis: rx.diagnosis,
        medicines: rx.medicines,
        instructions: "Take medicines after meals. Complete the full course."
      });
      setAiExplanation(explanation);
      toast({
        title: "Success!",
        description: "AI explanation generated successfully"
      });
    } catch (error: any) {
      console.error('Full error:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to generate AI explanation. Check console for details.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout role="patient" navItems={navItems} userName={user?.full_name || "Patient"}>
      <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="text-sm font-semibold text-foreground mb-3">💊 Your Latest Prescription</h3>
        <p className="text-sm text-muted-foreground mb-1">{rx.doctorName} · {rx.date}</p>
        <p className="text-sm font-medium text-foreground mb-2">Diagnosis: {rx.diagnosis}</p>
        {rx.medicines.map((m, i) => (
          <p key={i} className="text-sm text-muted-foreground">• {m.name} {m.dosage} — {m.frequency} for {m.duration}</p>
        ))}
        
        <button
          onClick={generateExplanation}
          disabled={loading}
          className="mt-4 w-full py-2.5 px-4 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Generating AI Explanation...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Get AI Explanation
            </>
          )}
        </button>
      </div>

      {aiExplanation && (
        <div className="bg-primary/5 rounded-xl border border-primary/20 p-6">
          <h3 className="text-sm font-semibold text-primary mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            AI Explanation
          </h3>
          <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap">
            {aiExplanation}
          </div>
        </div>
      )}

      {!aiExplanation && !loading && (
        <div className="bg-primary/5 rounded-xl border border-primary/20 p-6">
          <h3 className="text-sm font-semibold text-primary mb-3">🤖 AI Explanation</h3>
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p>
              <strong className="text-foreground">Paracetamol 500mg</strong> — Your doctor prescribed this to reduce your fever and relieve mild pain. 
              Take it 3 times daily after meals for 5 days. It's a safe and common pain reliever. Do not exceed 4g per day.
            </p>
            <p>
              <strong className="text-foreground">Amoxicillin 250mg</strong> — This is an antibiotic to fight bacterial infection. 
              Take it twice daily for the full 7 days even if you feel better. Stopping early may cause the infection to return.
            </p>
            <p className="text-xs text-muted-foreground/70 mt-4">
              💡 Click "Get AI Explanation" button above to get a personalized explanation powered by Groq AI (Llama 3.3)
            </p>
          </div>
        </div>
      )}

      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="text-sm font-semibold text-foreground mb-3">🏃 Lifestyle Recommendations</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>• Get 7-8 hours of sleep each night during recovery</li>
          <li>• Drink at least 8 glasses of water daily</li>
          <li>• Eat light, nutritious meals — avoid spicy and oily foods</li>
          <li>• Avoid strenuous physical activity for 3-5 days</li>
          <li>• Monitor your temperature twice daily</li>
        </ul>
      </div>

      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="text-sm font-semibold text-foreground mb-3">🛡️ Preventive Advice</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>• Wash hands frequently to prevent reinfection</li>
          <li>• Maintain a balanced diet rich in vitamins C and D</li>
          <li>• Consider getting annual flu vaccination</li>
          <li>• Schedule regular checkups every 6 months</li>
        </ul>
      </div>
    </div>
  </DashboardLayout>
  );
};

export default PatientAI;
