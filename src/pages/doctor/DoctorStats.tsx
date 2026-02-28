import DashboardLayout from "@/components/layout/DashboardLayout";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { weeklyAppointments, topDiagnoses } from "@/data/mockData";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/doctor" },
  { icon: "📅", label: "My Appointments", path: "/doctor/appointments" },
  { icon: "👥", label: "My Patients", path: "/doctor/patients" },
  { icon: "💊", label: "Write Prescription", path: "/doctor/prescription" },
  { icon: "🤖", label: "AI Assistant", path: "/doctor/ai" },
  { icon: "📈", label: "My Stats", path: "/doctor/stats" },
];

const DoctorStats = () => (
  <DashboardLayout role="doctor" navItems={navItems} userName="Dr. Aryan Malik">
    <div className="space-y-6">
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-base font-semibold text-foreground mb-4">Appointments per Week</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={weeklyAppointments}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214,32%,91%)" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(215,16%,47%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(215,16%,47%)" />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 13 }} />
              <Bar dataKey="count" fill="hsl(222,71%,40%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-base font-semibold text-foreground mb-4">Patient Satisfaction</h3>
          <div className="flex flex-col items-center justify-center h-64">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(214,32%,91%)" strokeWidth="10" />
                <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(160,84%,39%)" strokeWidth="10"
                  strokeDasharray={`${0.92 * 314} ${314}`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-foreground">92%</span>
                <span className="text-xs text-muted-foreground">Satisfied</span>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-card rounded-xl border border-border p-6 lg:col-span-2">
          <h3 className="text-base font-semibold text-foreground mb-4">Top Diagnoses This Month</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={topDiagnoses} cx="50%" cy="50%" outerRadius={100} dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {topDiagnoses.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 13 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  </DashboardLayout>
);

export default DoctorStats;
