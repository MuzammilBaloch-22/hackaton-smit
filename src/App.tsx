import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageDoctors from "./pages/admin/ManageDoctors";
import ManageReceptionists from "./pages/admin/ManageReceptionists";
import AdminAnalytics from "./pages/admin/AdminAnalytics";
import SubscriptionPlans from "./pages/admin/SubscriptionPlans";
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import DoctorAppointments from "./pages/doctor/DoctorAppointments";
import DoctorPatients from "./pages/doctor/DoctorPatients";
import WritePrescription from "./pages/doctor/WritePrescription";
import AIAssistant from "./pages/doctor/AIAssistant";
import DoctorStats from "./pages/doctor/DoctorStats";
import ReceptionistDashboard from "./pages/receptionist/ReceptionistDashboard";
import RegisterPatient from "./pages/receptionist/RegisterPatient";
import BookAppointment from "./pages/receptionist/BookAppointment";
import DailySchedule from "./pages/receptionist/DailySchedule";
import ReceptionistPatientList from "./pages/receptionist/ReceptionistPatientList";
import PatientDashboard from "./pages/patient/PatientDashboard";
import PatientProfile from "./pages/patient/PatientProfile";
import PatientAppointments from "./pages/patient/PatientAppointments";
import PatientPrescriptions from "./pages/patient/PatientPrescriptions";
import PatientAI from "./pages/patient/PatientAI";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/doctors" element={<ManageDoctors />} />
          <Route path="/admin/receptionists" element={<ManageReceptionists />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/subscriptions" element={<SubscriptionPlans />} />
          <Route path="/admin/settings" element={<AdminDashboard />} />
          <Route path="/doctor" element={<DoctorDashboard />} />
          <Route path="/doctor/appointments" element={<DoctorAppointments />} />
          <Route path="/doctor/patients" element={<DoctorPatients />} />
          <Route path="/doctor/prescription" element={<WritePrescription />} />
          <Route path="/doctor/ai" element={<AIAssistant />} />
          <Route path="/doctor/stats" element={<DoctorStats />} />
          <Route path="/receptionist" element={<ReceptionistDashboard />} />
          <Route path="/receptionist/register" element={<RegisterPatient />} />
          <Route path="/receptionist/book" element={<BookAppointment />} />
          <Route path="/receptionist/schedule" element={<DailySchedule />} />
          <Route path="/receptionist/patients" element={<ReceptionistPatientList />} />
          <Route path="/patient" element={<PatientDashboard />} />
          <Route path="/patient/profile" element={<PatientProfile />} />
          <Route path="/patient/appointments" element={<PatientAppointments />} />
          <Route path="/patient/prescriptions" element={<PatientPrescriptions />} />
          <Route path="/patient/ai" element={<PatientAI />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
