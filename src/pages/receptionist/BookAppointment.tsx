import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { patients, doctors, timeSlots, unavailableSlots } from "@/data/mockData";
import { useToast } from "@/hooks/use-toast";
import { Check } from "lucide-react";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/receptionist" },
  { icon: "➕", label: "Register Patient", path: "/receptionist/register" },
  { icon: "📅", label: "Book Appointment", path: "/receptionist/book" },
  { icon: "📋", label: "Daily Schedule", path: "/receptionist/schedule" },
  { icon: "👥", label: "Patient List", path: "/receptionist/patients" },
];

const BookAppointment = () => {
  const [step, setStep] = useState(1);
  const [selectedPatient, setSelectedPatient] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [selectedDate, setSelectedDate] = useState("2026-02-28");
  const [selectedTime, setSelectedTime] = useState("");
  const [booked, setBooked] = useState(false);
  const { toast } = useToast();

  const handleBook = () => {
    setBooked(true);
    toast({ title: "Appointment booked!", description: `${selectedPatient} with ${selectedDoctor} at ${selectedTime}` });
  };

  return (
    <DashboardLayout role="receptionist" navItems={navItems} userName="Hina Saeed">
      <div className="max-w-2xl mx-auto">
        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                {booked && s === 3 ? <Check className="w-4 h-4" /> : s}
              </div>
              {s < 3 && <div className={`w-12 h-0.5 ${step > s ? "bg-primary" : "bg-border"}`} />}
            </div>
          ))}
        </div>

        {booked ? (
          <div className="bg-card rounded-xl border border-border p-8 text-center animate-slide-up">
            <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">Appointment Booked!</h3>
            <p className="text-muted-foreground mb-1">{selectedPatient} → {selectedDoctor}</p>
            <p className="text-muted-foreground">{selectedDate} at {selectedTime}</p>
            <button onClick={() => { setBooked(false); setStep(1); setSelectedPatient(""); setSelectedDoctor(""); setSelectedTime(""); }}
              className="mt-6 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
              Book Another
            </button>
          </div>
        ) : (
          <div className="bg-card rounded-xl border border-border p-6">
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Step 1: Select Patient</h3>
                <select value={selectedPatient} onChange={e => setSelectedPatient(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none">
                  <option value="">Choose a patient...</option>
                  {patients.map(p => <option key={p.id} value={p.name}>{p.name} — {p.phone}</option>)}
                </select>
                <button disabled={!selectedPatient} onClick={() => setStep(2)}
                  className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-50">
                  Next
                </button>
              </div>
            )}
            {step === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Step 2: Select Doctor & Time</h3>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Doctor</label>
                  <select value={selectedDoctor} onChange={e => setSelectedDoctor(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none">
                    <option value="">Choose a doctor...</option>
                    {doctors.map(d => <option key={d.id} value={d.name}>{d.name} — {d.specialization}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Date</label>
                  <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none" />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Time Slot</label>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {timeSlots.map(t => {
                      const unavailable = unavailableSlots.includes(t);
                      return (
                        <button key={t} disabled={unavailable}
                          onClick={() => setSelectedTime(t)}
                          className={`py-2 rounded-lg text-xs font-medium transition-colors ${
                            unavailable ? "bg-muted text-muted-foreground/40 cursor-not-allowed line-through" :
                            selectedTime === t ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-accent"
                          }`}>
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-xl border-2 border-border text-foreground font-semibold hover:bg-accent transition-colors">
                    Back
                  </button>
                  <button disabled={!selectedDoctor || !selectedTime} onClick={() => setStep(3)}
                    className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-50">
                    Next
                  </button>
                </div>
              </div>
            )}
            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Step 3: Confirm Booking</h3>
                <div className="bg-muted/50 rounded-xl p-5 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Patient</span>
                    <span className="font-medium text-foreground">{selectedPatient}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Doctor</span>
                    <span className="font-medium text-foreground">{selectedDoctor}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-medium text-foreground">{selectedDate}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Time</span>
                    <span className="font-medium text-foreground">{selectedTime}</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="flex-1 py-3 rounded-xl border-2 border-border text-foreground font-semibold hover:bg-accent transition-colors">
                    Back
                  </button>
                  <button onClick={handleBook}
                    className="flex-1 py-3 rounded-xl bg-secondary text-secondary-foreground font-semibold hover:opacity-90 transition-opacity">
                    ✅ Confirm Booking
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default BookAppointment;
