import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Activity, Users, Calendar, FileText, Bot, BarChart3, Shield, ArrowRight, Check, Star } from "lucide-react";
import { testimonials } from "@/data/mockData";

const features = [
  { icon: Users, title: "Patient Management", desc: "Complete patient records, medical history, and demographics in one place." },
  { icon: Calendar, title: "Smart Scheduling", desc: "Intelligent appointment booking with conflict detection and reminders." },
  { icon: FileText, title: "E-Prescriptions", desc: "Digital prescriptions with PDF generation and medicine database." },
  { icon: Bot, title: "AI Assistant", desc: "AI-powered symptom checking and prescription explanations." },
  { icon: BarChart3, title: "Analytics Dashboard", desc: "Real-time insights into clinic performance and patient trends." },
  { icon: Shield, title: "Multi-role Access", desc: "Secure role-based access for admins, doctors, receptionists & patients." },
];

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

const Landing = () => (
  <div className="min-h-screen bg-background">
    {/* Navbar */}
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg gradient-hero flex items-center justify-center">
            <Activity className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground tracking-tight">MediCore</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
          <a href="#testimonials" className="hover:text-foreground transition-colors">Testimonials</a>
        </div>
        <Link to="/login"
          className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity">
          Sign In
        </Link>
      </div>
    </nav>

    {/* Hero */}
    <section className="pt-32 pb-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 gradient-hero opacity-[0.03]" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto text-center relative">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Star className="w-3.5 h-3.5" /> Trusted by 500+ clinics
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight tracking-tight">
            Digitize Your Clinic,{" "}
            <span className="text-gradient">Elevate Patient Care</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            The all-in-one SaaS platform for modern clinics. Manage appointments, prescriptions, and patients with AI-powered intelligence.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login"
              className="px-8 py-3.5 text-base font-semibold rounded-xl gradient-hero text-primary-foreground hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
              Get Started Free <ArrowRight className="w-4 h-4" />
            </Link>
            <button className="px-8 py-3.5 text-base font-semibold rounded-xl border-2 border-border text-foreground hover:bg-accent transition-colors">
              Watch Demo
            </button>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Features */}
    <section id="features" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.5 }}
          className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground">Everything Your Clinic Needs</h2>
          <p className="mt-3 text-muted-foreground text-lg">Powerful features designed for healthcare professionals</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div key={f.title} initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeUp} transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-xl bg-card border border-border hover:shadow-lg hover:border-primary/20 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Pricing */}
    <section id="pricing" className="py-20 px-4 bg-muted/50">
      <div className="max-w-4xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground">Simple, Transparent Pricing</h2>
          <p className="mt-3 text-muted-foreground text-lg">Start free, upgrade when you're ready</p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Free */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.1 }}
            className="p-8 rounded-2xl bg-card border border-border">
            <h3 className="text-xl font-bold text-foreground">Free</h3>
            <p className="text-3xl font-extrabold text-foreground mt-4">$0<span className="text-base font-normal text-muted-foreground">/mo</span></p>
            <ul className="mt-6 space-y-3">
              {["Up to 20 patients", "Basic analytics", "Appointment booking", "Single user"].map(f => (
                <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-secondary" />{f}
                </li>
              ))}
            </ul>
            <Link to="/login" className="mt-8 block text-center py-3 rounded-xl border-2 border-border text-foreground font-semibold hover:bg-accent transition-colors">
              Get Started
            </Link>
          </motion.div>
          {/* Pro */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: 0.2 }}
            className="p-8 rounded-2xl bg-card border-2 border-primary relative overflow-hidden">
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold">POPULAR</div>
            <h3 className="text-xl font-bold text-foreground">Pro</h3>
            <p className="text-3xl font-extrabold text-foreground mt-4">$29<span className="text-base font-normal text-muted-foreground">/mo</span></p>
            <ul className="mt-6 space-y-3">
              {["Unlimited patients", "AI-powered features", "Advanced analytics", "Multi-role access", "Priority support", "PDF prescriptions"].map(f => (
                <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-secondary" />{f}
                </li>
              ))}
            </ul>
            <Link to="/login" className="mt-8 block text-center py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
              Start Pro Trial
            </Link>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section id="testimonials" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground">Loved by Clinics Everywhere</h2>
          <p className="mt-3 text-muted-foreground text-lg">See what healthcare professionals say about MediCore</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeUp} transition={{ delay: i * 0.15 }}
              className="p-6 rounded-xl bg-card border border-border">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">{t.avatar}</div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.clinic}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Footer */}
    <footer className="border-t border-border py-12 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg gradient-hero flex items-center justify-center">
            <Activity className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-bold text-foreground">MediCore</span>
        </div>
        <div className="flex gap-8 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
          <a href="#" className="hover:text-foreground transition-colors">Terms</a>
          <a href="#" className="hover:text-foreground transition-colors">Support</a>
          <a href="#" className="hover:text-foreground transition-colors">Contact</a>
        </div>
        <p className="text-sm text-muted-foreground">© 2026 MediCore. All rights reserved.</p>
      </div>
    </footer>
  </div>
);

export default Landing;
