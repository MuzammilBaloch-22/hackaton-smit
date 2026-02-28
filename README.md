# 🏥 MediCore - Clinic Management System

A modern, full-stack clinic management SaaS platform built for healthcare providers. Manage patients, appointments, prescriptions, and get AI-powered medical assistance.

![MediCore](https://img.shields.io/badge/MediCore-Clinic%20Management-blue)
![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?logo=supabase)
![Groq](https://img.shields.io/badge/Groq-AI%20Powered-orange)

---

## 🌟 Features

### 👨‍⚕️ For Doctors
- View today's appointments and schedule
- Access patient medical history
- Write and manage prescriptions
- AI-powered prescription explanations
- Track personal statistics and performance

### 🏥 For Receptionists
- Register new patients
- Book and manage appointments
- View daily schedule
- Search and manage patient records
- Real-time appointment tracking

### 👤 For Patients
- View appointment history
- Access prescriptions and medical records
- Get AI-powered explanations of prescriptions
- Book appointments online
- Manage personal health profile

### 🔐 For Admins
- Manage doctors and receptionists
- View analytics and reports
- Monitor system-wide statistics
- Subscription plan management

---

## 🤖 AI Integration

MediCore uses **Groq AI (Llama 3.3 70B)** to provide:
- Prescription explanations in simple language
- Medical terminology breakdown
- Lifestyle recommendations
- Preventive health advice

**Why Groq?**
- ⚡ Ultra-fast responses (2-3 seconds)
- 🆓 Free tier with 30 requests/minute
- 🧠 Powered by Llama 3.3 70B model
- 🔒 Secure API integration

---

## 🛠️ Tech Stack

### Frontend
- **React 18.3** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Recharts** - Data visualization
- **Framer Motion** - Animations

### Backend & Database
- **Supabase** - PostgreSQL database
- **Supabase Auth** - Authentication (planned)
- **Row Level Security** - Data protection

### AI & APIs
- **Groq SDK** - AI integration
- **Llama 3.3 70B** - Language model

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Supabase account
- Groq API key

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/MuzammilBaloch-22/hackaton-smit.git
cd hackaton-smit
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_GROQ_API_KEY=your_groq_api_key
```

4. **Set up Supabase database**

- Go to your Supabase project
- Open SQL Editor
- Copy and run the SQL from `supabase-schema.sql`

5. **Start development server**
```bash
npm run dev
```

Visit `http://localhost:8080`

---

## 📊 Database Schema

### Tables
- `users` - All system users (admin, doctor, receptionist, patient)
- `doctors` - Doctor-specific information
- `patients` - Patient medical records
- `receptionists` - Receptionist details
- `appointments` - Appointment bookings
- `prescriptions` - Medical prescriptions
- `medical_history` - Patient medical history

### Relationships
- Users → Doctors/Patients/Receptionists (one-to-one)
- Appointments → Patients & Doctors (many-to-one)
- Prescriptions → Appointments (one-to-one)

---

## 🔑 Demo Credentials

After running the SQL schema, use these credentials:

**Admin:**
- Email: `admin@medicore.com`
- Password: `admin123`

**Doctor:**
- Email: `aryan.malik@medicore.com`
- Password: `doctor123`

**Receptionist:**
- Email: `receptionist@medicore.com`
- Password: `recep123`

**Patient:**
- Email: `ahmed.ali@patient.com`
- Password: `patient123`

---

## 🌐 Deployment

### Deploy to Netlify

1. **Push to GitHub** (already done!)

2. **Connect to Netlify**
   - Go to [Netlify](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Select your GitHub repository

3. **Configure build settings**
   - Build command: `npm run build`
   - Publish directory: `dist`

4. **Add environment variables**
   - Go to Site settings → Environment variables
   - Add all three variables from your `.env` file

5. **Deploy!**

---

## 📁 Project Structure

```
medicore/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── layout/       # Layout components
│   │   └── ui/           # shadcn/ui components
│   ├── contexts/         # React contexts (Auth)
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utilities and configs
│   │   ├── supabase.ts  # Supabase client
│   │   └── groq.ts      # Groq AI integration
│   ├── pages/            # Page components
│   │   ├── admin/       # Admin dashboard pages
│   │   ├── doctor/      # Doctor dashboard pages
│   │   ├── patient/     # Patient dashboard pages
│   │   └── receptionist/# Receptionist pages
│   └── data/            # Mock data (for development)
├── public/              # Static assets
└── supabase-schema.sql  # Database schema
```

---

## 🔐 Security Features

- Row Level Security (RLS) policies
- Role-based access control
- Secure API key management
- Environment variable protection
- Input validation and sanitization

---

## 🎨 Design System

- **Primary Color:** Deep Blue (#1e40af)
- **Success Color:** Emerald Green (#10b981)
- **Background:** Light Gray (#f8fafc)
- **Sidebar:** Dark Navy (#0f172a)
- **Font:** Inter
- **UI Framework:** shadcn/ui + Tailwind CSS

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Author

**Muzammil Baloch**
- GitHub: [@MuzammilBaloch-22](https://github.com/MuzammilBaloch-22)

---

## 🙏 Acknowledgments

- [Supabase](https://supabase.com) - Backend infrastructure
- [Groq](https://groq.com) - AI integration
- [shadcn/ui](https://ui.shadcn.com) - UI components
- [Tailwind CSS](https://tailwindcss.com) - Styling framework

---

## 📞 Support

For support, email muzammilbaloch@example.com or open an issue on GitHub.

---

Made with ❤️ for SMIT Hackathon
