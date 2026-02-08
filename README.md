# Cyber Info World - Enterprise IT & AI Solutions

Modern, futuristic React + Vite + Tailwind CSS business website for Cyber Info World, featuring enterprise-grade IT and AI services.

## 🚀 Features

- **Futuristic Design**: Modern UI with gradient backgrounds, glassmorphism effects, and smooth animations
- **Responsive**: Mobile-first design that works on all devices
- **Contact Form**: Integrated with Supabase for lead management
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Fast Performance**: Built with Vite for lightning-fast development and builds

## 🛠️ Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Database**: Supabase
- **Deployment**: Ready for Vercel, Netlify, or any static hosting

## 📋 Services Offered

- Managed IT & Cybersecurity
- AI Training & Consultancy
- Strategic IT Advisory
- Web Development
- Cloud Solutions
- Data Analytics

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/wagihs/cyber-info-world-website.git
cd cyber-info-world-website
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file with your Supabase credentials:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

## 📧 Contact

- **Owner**: Wagih Saqqaw
- **Phone**: +44 7466 444 759
- **Email**: wagih@cyberinfoworld.com
- **Website**: [cyberinfoworld.com](https://cyberinfoworld.com)
- **Location**: Southgate, London, UK

## 📄 License

© 2026 Cyber Info World. All rights reserved.

## 🗄️ Database Schema

The contact form saves submissions to a Supabase `leads` table with the following structure:

```sql
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 🎨 Design Features

- Animated gradient backgrounds
- Glassmorphism card effects
- Neon glow hover effects
- Smooth scroll animations
- Responsive navigation
- Modern typography

---

Built with ❤️ by Cyber Info World
