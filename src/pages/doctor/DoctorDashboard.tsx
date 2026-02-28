import { useState, useEffect } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatCard from "@/components/StatCard";
import StatusBadge from "@/components/StatusBadge";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { Loader2 } from "lucide-react";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/doctor" },
  { icon: "📅", label: "My Appointments", path: "/doctor/appointments" },
  { icon: "👥", label: "My Patients", path: "/doctor/patients" },
  { icon: "💊", label: "Write Prescription", path: "/doctor/prescription" },
  { icon: "🤖", label: "AI Assistant", path: "/doctor/ai" },
  { icon: "📈", label: "My Stats", path: "/doctor/stats" },
];

const DoctorDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [doctorId, setDoctorId] = useState<string | null>(null);
  const [stats, setStats] = useState({
    todayAppointments: 0,
    totalPatients: 0,
    prescriptions: 0,
    pending: 0
  });
  const [todaySchedule, setTodaySchedule] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      fetchDoctorData();
    }
  }, [user]);

  const fetchDoctorData = async () => {
    try {
      setLoading(true);

      // Get doctor ID from user ID
      const { data: doctorData } = await supabase
        .from('doctors')
        .select('id')
        .eq('user_id', user?.id)
        .single();

      if (!doctorData) {
        console.error('Doctor profile not found');
        setLoading(false);
        return;
      }

      setDoctorId(doctorData.id);

      // Get today's date
      const today = new Date().toISOString().split('T')[0];

      // Fetch today's appointments for this doctor
      const { data: todayAppts } = await supabase
        .from('appointments')
        .select(`
          *,
          patient:patients(
            user:users(full_name)
          )
        `)
        .eq('doctor_id', doctorData.id)
        .eq('appointment_date', today)
        .order('appointment_time', { ascending: true });

      // Count total unique patients for this doctor
      const { data: allAppts } = await supabase
        .from('appointments')
        .select('patient_id')
        .eq('doctor_id', doctorData.id);

      const uniquePatients = new Set(allAppts?.map(a => a.patient_id) || []);

      // Count prescriptions written by this doctor
      const { count: prescriptionCount } = await supabase
        .from('prescriptions')
        .select('*', { count: 'exact', head: true })
        .eq('doctor_id', doctorData.id);

      // Count pending appointments
      const { count: pendingCount } = await supabase
        .from('appointments')
        .select('*', { count: 'exact', head: true })
        .eq('doctor_id', doctorData.id)
        .eq('status', 'pending');

      setStats({
        todayAppointments: todayAppts?.length || 0,
        totalPatients: uniquePatients.size,
        prescriptions: prescriptionCount || 0,
        pending: pendingCount || 0
      });

      setTodaySchedule(todayAppts || []);
    } catch (error) {
      console.error('Error fetching doctor data:', error);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <DashboardLayout role="doctor" navItems={navItems} userName={user?.full_name || "Doctor"}>
      <div className="space-y-6">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard title="Today's Appointments" value={stats.todayAppointments.toString()} icon="📅" color="blue" />
              <StatCard title="Total Patients" value={stats.totalPatients.toString()} icon="👥" color="green" />
              <StatCard title="Prescriptions Written" value={stats.prescriptions.toString()} icon="💊" color="purple" />
              <StatCard title="Pending Appointments" value={stats.pending.toString()} icon="⏳" color="orange" />
            </div>

            <div className="bg-card rounded-xl border border-border p-6">
              <h3 className="text-base font-semibold text-foreground mb-4">Today's Schedule</h3>
              {todaySchedule.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">No appointments scheduled for today</p>
              ) : (
                <div className="space-y-3">
                  {todaySchedule.map((appointment) => (
                    <div key={appointment.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                      <span className="text-sm font-mono text-muted-foreground w-20 flex-shrink-0">
                        {appointment.appointment_time?.substring(0, 5)}
                      </span>
                      <div className="flex-1 min-w-0">
                        <span className="text-sm font-medium text-foreground">
                          {appointment.patient?.user?.full_name || 'Unknown Patient'}
                        </span>
                        <span className="text-sm text-muted-foreground ml-2">
                          — {appointment.reason || 'General Checkup'}
                        </span>
                      </div>
                      <StatusBadge status={appointment.status} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-card rounded-xl border border-border p-6">
              <h3 className="text-base font-semibold text-foreground mb-4">Recent Appointments</h3>
              {todaySchedule.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">No recent appointments</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left px-4 py-2 text-xs font-semibold text-muted-foreground uppercase">Patient</th>
                        <th className="text-left px-4 py-2 text-xs font-semibold text-muted-foreground uppercase">Reason</th>
                        <th className="text-left px-4 py-2 text-xs font-semibold text-muted-foreground uppercase">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {todaySchedule.map(appointment => (
                        <tr key={appointment.id} className="border-b border-border last:border-0">
                          <td className="px-4 py-3 text-sm font-medium text-foreground">
                            {appointment.patient?.user?.full_name || 'Unknown'}
                          </td>
                          <td className="px-4 py-3 text-sm text-muted-foreground">
                            {appointment.reason || 'General Checkup'}
                          </td>
                          <td className="px-4 py-3"><StatusBadge status={appointment.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default DoctorDashboard;
