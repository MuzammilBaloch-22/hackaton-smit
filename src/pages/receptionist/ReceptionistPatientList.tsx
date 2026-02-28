import { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { Search, X, Loader2 } from "lucide-react";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/receptionist" },
  { icon: "➕", label: "Register Patient", path: "/receptionist/register" },
  { icon: "📅", label: "Book Appointment", path: "/receptionist/book" },
  { icon: "📋", label: "Daily Schedule", path: "/receptionist/schedule" },
  { icon: "👥", label: "Patient List", path: "/receptionist/patients" },
];

const ReceptionistPatientList = () => {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [patients, setPatients] = useState<any[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<any | null>(null);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('patients')
        .select(`
          *,
          user:users(
            id,
            email,
            full_name,
            phone
          )
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPatients(data || []);
    } catch (error) {
      console.error('Error fetching patients:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateAge = (dob: string) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const filtered = patients.filter(p => 
    p.user?.full_name?.toLowerCase().includes(search.toLowerCase()) || 
    p.user?.phone?.includes(search) ||
    p.user?.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout role="receptionist" navItems={navItems} userName={user?.full_name || "Receptionist"}>
      <div className="space-y-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, phone or email..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-input bg-background text-sm focus:ring-2 focus:ring-ring outline-none" />
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            {filtered.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No patients found</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Name</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase hidden sm:table-cell">Age</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase hidden md:table-cell">Gender</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase hidden lg:table-cell">Contact</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Blood Group</th>
                      <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(p => (
                      <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                              {p.user?.full_name?.split(" ").map((n: string) => n[0]).join("") || "?"}
                            </div>
                            <span className="text-sm font-medium text-foreground">{p.user?.full_name || 'Unknown'}</span>
                          </div>
                        </td>
                        <td className="px-6 py-3 text-sm text-foreground hidden sm:table-cell">{calculateAge(p.date_of_birth)}</td>
                        <td className="px-6 py-3 text-sm text-foreground hidden md:table-cell">{p.gender}</td>
                        <td className="px-6 py-3 text-sm text-muted-foreground hidden lg:table-cell">{p.user?.phone || 'N/A'}</td>
                        <td className="px-6 py-3 text-sm text-muted-foreground">{p.blood_group || 'N/A'}</td>
                        <td className="px-6 py-3">
                          <button onClick={() => setSelectedPatient(p)} className="text-sm text-primary hover:underline font-medium">View</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>

      {selectedPatient && (
        <div className="fixed inset-0 bg-foreground/50 flex items-center justify-center z-50 p-4" onClick={() => setSelectedPatient(null)}>
          <div className="bg-card rounded-2xl border border-border p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-lg font-bold text-primary">
                  {selectedPatient.user?.full_name?.split(" ").map((n: string) => n[0]).join("") || "?"}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{selectedPatient.user?.full_name || 'Unknown'}</h3>
                  <p className="text-sm text-muted-foreground">{calculateAge(selectedPatient.date_of_birth)} yrs · {selectedPatient.gender}</p>
                </div>
              </div>
              <button onClick={() => setSelectedPatient(null)}><X className="w-5 h-5 text-muted-foreground" /></button>
            </div>
            <div className="space-y-3 text-sm">
              {[
                ["Blood Group", selectedPatient.blood_group || 'N/A'],
                ["Phone", selectedPatient.user?.phone || 'N/A'],
                ["Email", selectedPatient.user?.email || 'N/A'],
                ["Address", selectedPatient.address || 'N/A'],
                ["Date of Birth", selectedPatient.date_of_birth],
                ["Emergency Contact", selectedPatient.emergency_contact || 'N/A'],
              ].map(([l, v]) => (
                <div key={l} className="flex justify-between py-1 border-b border-border last:border-0">
                  <span className="text-muted-foreground">{l}</span>
                  <span className="font-medium text-foreground text-right">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default ReceptionistPatientList;
