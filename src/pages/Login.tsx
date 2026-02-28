import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Activity, Eye, EyeOff, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/lib/supabase";

const roles = [
  { value: "admin", label: "Admin", path: "/admin" },
  { value: "doctor", label: "Doctor", path: "/doctor" },
  { value: "receptionist", label: "Receptionist", path: "/receptionist" },
  { value: "patient", label: "Patient", path: "/patient" },
];

const demoCredentials = [
  { role: "Admin", email: "admin@medicore.com", password: "admin123" },
  { role: "Doctor", email: "aryan.malik@medicore.com", password: "doctor123" },
  { role: "Receptionist", email: "receptionist@medicore.com", password: "recep123" },
  { role: "Patient", email: "ahmed.ali@patient.com", password: "patient123" },
];

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("admin");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Check if user exists with this email and password
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .eq('password', password)
        .single();

      if (userError || !userData) {
        toast({
          title: "Login Failed",
          description: "Invalid email or password",
          variant: "destructive"
        });
        setLoading(false);
        return;
      }

      // Store user data in localStorage
      localStorage.setItem('medicore_user', JSON.stringify(userData));

      // Navigate to dashboard based on user's role (not selected role)
      const userRole = roles.find(r => r.value === userData.role);
      
      toast({
        title: "Welcome back!",
        description: `Signed in as ${userData.full_name} (${userData.role})`
      });
      
      navigate(userRole?.path || "/admin");
    } catch (error) {
      console.error('Login error:', error);
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = (demoRole: string) => {
    const cred = demoCredentials.find(c => c.role === demoRole);
    const r = roles.find(r => r.label === demoRole);
    if (cred && r) {
      setEmail(cred.email);
      setRole(r.value);
      setPassword(cred.password);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl gradient-hero flex items-center justify-center mx-auto mb-4">
            <Activity className="w-7 h-7 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Welcome to MediCore</h1>
          <p className="text-muted-foreground mt-1">Sign in to your clinic dashboard</p>
        </div>

        <div className="bg-card rounded-2xl border border-border shadow-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                placeholder="you@medicore.com"
                className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Password</label>
              <div className="relative">
                <input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} required
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition pr-11" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Role (Optional - Auto-detected)</label>
              <select value={role} onChange={e => setRole(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition opacity-50 cursor-not-allowed"
                disabled>
                {roles.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
              </select>
              <p className="text-xs text-muted-foreground mt-1">Your role will be detected automatically</p>
            </div>
            <div className="flex justify-end">
              <button type="button" className="text-sm text-primary hover:underline">Forgot password?</button>
            </div>
            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Signing in...</> : "Sign In"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link to="/signup" className="text-primary hover:underline font-medium">
                Create Account
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-6 bg-card rounded-2xl border border-border p-5">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Demo Credentials</p>
          <div className="grid grid-cols-2 gap-2">
            {demoCredentials.map(c => (
              <button key={c.role} onClick={() => quickLogin(c.role)}
                className="text-left px-3 py-2 rounded-lg hover:bg-accent transition-colors border border-transparent hover:border-border">
                <p className="text-xs font-semibold text-foreground">{c.role}</p>
                <p className="text-xs text-muted-foreground truncate">{c.email}</p>
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3">Click any role above to auto-fill credentials</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
