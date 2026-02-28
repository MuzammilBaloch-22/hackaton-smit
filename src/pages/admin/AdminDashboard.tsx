import DashboardLayout from "@/components/layout/DashboardLayout";
import StatCard from "@/components/StatCard";
import StatusBadge from "@/components/StatusBadge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { monthlyAppointments, topDiagnoses, patientGrowth, appointments } from "@/data/mockData";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/admin" },
  { icon: "👨‍⚕️", label: "Manage Doctors", path: "/admin/doctors" },
  { icon: "👤", label: "Manage Receptionists", path: "/admin/receptionists" },
  { icon: "📊", label: "Analytics", path: "/admin/analytics" },
  { icon: "💳", label: "Subscription Plans", path: "/admin/subscriptions" },
  { icon: "⚙️", label: "Settings", path: "/admin/settings" },
];

const recentActivity = appointments.slice(0, 5);

const AdminDashboard = () => {
  const { user } = useAuth();
  
  return (
    <DashboardLayout role="admin" navItems={navItems} userName={user?.full_name || "Admin"}>
      <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Patients" value="1,284" icon="👥" color="green" trend={{ value: "+12% this month", positive: true }} />
        <StatCard title="Total Doctors" value="18" icon="👨‍⚕️" color="blue" />
        <StatCard title="Today's Appointments" value="47" icon="📅" color="orange" />
        <StatCard title="Monthly Revenue" value="$8,420" icon="💰" color="green" trend={{ value: "+8% vs last month", positive: true }} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-base font-semibold text-foreground mb-4">Monthly Appointments</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyAppointments}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214,32%,91%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(215,16%,47%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(215,16%,47%)" />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(214,32%,91%)", fontSize: 13 }} />
              <Bar dataKey="count" fill="hsl(222,71%,40%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-base font-semibold text-foreground mb-4">Top Diagnoses</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={topDiagnoses} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {topDiagnoses.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 13 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-base font-semibold text-foreground mb-4">Patient Growth</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={patientGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214,32%,91%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(215,16%,47%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(215,16%,47%)" />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 13 }} />
              <Line type="monotone" dataKey="patients" stroke="hsl(160,84%,39%)" strokeWidth={2.5} dot={{ fill: "hsl(160,84%,39%)", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-base font-semibold text-foreground mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map(a => (
              <div key={a.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <p className="text-sm font-medium text-foreground">{a.patientName}</p>
                  <p className="text-xs text-muted-foreground">{a.doctorName} · {a.time}</p>
                </div>
                <StatusBadge status={a.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </DashboardLayout>
  );
};

export default AdminDashboard;
