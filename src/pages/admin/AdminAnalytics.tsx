import DashboardLayout from "@/components/layout/DashboardLayout";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { revenueData, ageGroups, doctorActivity, topDiagnoses } from "@/data/mockData";

const navItems = [
  { icon: "🏠", label: "Dashboard", path: "/admin" },
  { icon: "👨‍⚕️", label: "Manage Doctors", path: "/admin/doctors" },
  { icon: "👤", label: "Manage Receptionists", path: "/admin/receptionists" },
  { icon: "📊", label: "Analytics", path: "/admin/analytics" },
  { icon: "💳", label: "Subscription Plans", path: "/admin/subscriptions" },
  { icon: "⚙️", label: "Settings", path: "/admin/settings" },
];

const AdminAnalytics = () => (
  <DashboardLayout role="admin" navItems={navItems} userName="Admin User">
    <div className="space-y-6">
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-base font-semibold text-foreground mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214,32%,91%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(215,16%,47%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(215,16%,47%)" />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 13 }} formatter={(value: number) => [`$${value}`, "Revenue"]} />
              <Line type="monotone" dataKey="revenue" stroke="hsl(160,84%,39%)" strokeWidth={2.5} dot={{ fill: "hsl(160,84%,39%)", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-base font-semibold text-foreground mb-4">Appointment Status Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={topDiagnoses} cx="50%" cy="50%" innerRadius={70} outerRadius={110} dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {topDiagnoses.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 13 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-base font-semibold text-foreground mb-4">Most Active Doctors</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={doctorActivity} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214,32%,91%)" />
              <XAxis type="number" tick={{ fontSize: 12 }} stroke="hsl(215,16%,47%)" />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} stroke="hsl(215,16%,47%)" width={120} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 13 }} />
              <Bar dataKey="appointments" fill="hsl(222,71%,40%)" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="text-base font-semibold text-foreground mb-4">Patient Demographics</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={ageGroups} cx="50%" cy="50%" outerRadius={110} dataKey="value"
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}>
                {ageGroups.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 13 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  </DashboardLayout>
);

export default AdminAnalytics;
