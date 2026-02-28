import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatCard from "@/components/StatCard";
import StatusBadge from "@/components/StatusBadge";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/contexts/AuthContext";
import { Loader2 } from "lucide-react";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/receptionist" },
  { icon: "➕", label: "Register Patient", path: "/receptionist/register" },
  { icon: "📅", label: "Book Appointment", path: "/receptionist/book" },
  { icon: "📋", label: "Daily Schedule", path: "/receptionist/schedule" },
  { icon: "👥", label: "Patient List", path: "/receptionist/patients" },
];

const ReceptionistDashboard = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalPatients: 0,
    todayAppointments: 0,
    pendingAppointments: 0
  });
  const [todayAppointments, setTodayAppointments] = useState<any[]>([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Get today's date
      const today = new Date().toISOString().split('T')[0];

      // Fetch total patients count
      const { count: patientsCount } = await supabase
        .from('patients')
        .select('*', { count: 'exact', head: true });

      // Fetch today's appointments with patient and doctor details
      const { data: appointments } = await supabase
        .from('appointments')
        .select(`
          *,
          patient:patients(
            user:users(full_name)
          ),
          doctor:doctors(
            user:users(full_name)
          )
        `)
        .eq('appointment_date', today)
        .order('appointment_time', { ascending: true });

      // Count pending appointments
      const { count: pendingCount } = await supabase
        .from('appointments')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'pending');

      setStats({
        totalPatients: patientsCount || 0,
        todayAppointments: appointments?.length || 0,
        pendingAppointments: pendingCount || 0
      });

      setTodayAppointments(appointments || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <DashboardLayout role="receptionist" navItems={navItems} userName={user?.full_name || "Receptionist"}>
      <div className="space-y-6">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard title="Total Patients" value={stats.totalPatients.toString()} icon="👤" color="green" />
              <StatCard title="Today's Appointments" value={stats.todayAppointments.toString()} icon="📅" color="blue" />
              <StatCard title="Pending Appointments" value={stats.pendingAppointments.toString()} icon="⏳" color="orange" />
            </div>

            <div className="flex gap-3 flex-wrap">
              <Link to="/receptionist/register" className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
                ➕ Register Patient
              </Link>
              <Link to="/receptionist/book" className="px-5 py-2.5 rounded-xl bg-secondary text-secondary-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
                📅 Book Appointment
              </Link>
            </div>

            <div className="bg-card rounded-xl border border-border p-6">
              <h3 className="text-base font-semibold text-foreground mb-4">Today's Appointments</h3>
              {todayAppointments.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">No appointments scheduled for today</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Time</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Patient</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase hidden md:table-cell">Doctor</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {todayAppointments.map(appointment => (
                        <tr key={appointment.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                          <td className="px-4 py-3 text-sm font-mono text-muted-foreground">
                            {appointment.appointment_time?.substring(0, 5)}
                          </td>
                          <td className="px-4 py-3 text-sm font-medium text-foreground">
                            {appointment.patient?.user?.full_name || 'Unknown Patient'}
                          </td>
                          <td className="px-4 py-3 text-sm text-muted-foreground hidden md:table-cell">
                            {appointment.doctor?.user?.full_name || 'Unknown Doctor'}
                          </td>
                          <td className="px-4 py-3">
                            <StatusBadge status={appointment.status} />
                          </td>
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

export default ReceptionistDashboard;
