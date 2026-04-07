import React from 'react';
import { motion } from 'motion/react';
import {
  Stethoscope,
  Calendar,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  ChevronRight,
  Star
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface LandingPageProps {
  onAuthClick: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onAuthClick }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen selection:bg-black selection:text-white">
      <Navbar onAuthClick={onAuthClick} user={user} />
      <main>
        <Hero onAuthClick={onAuthClick} />
        <ValueProposition />
        <Questionnaire />
        <Testimonials />
        <CTA onAuthClick={onAuthClick} />
      </main>
      <Footer />
    </div>
  );
};

const Navbar = ({ onAuthClick, user }: { onAuthClick: () => void; user: any }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      onAuthClick();
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black rounded flex items-center justify-center">
                <Stethoscope className="text-white w-5 h-5" />
              </div>
              <span className="font-bold tracking-tight text-xl">DENTIST<span className="text-gray-400">AI</span></span>
            </div>

            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
              <a href="#features" className="hover:text-black transition-colors">Features</a>
              <a href="#proof" className="hover:text-black transition-colors">Success Stories</a>
              {user ? (
                <button
                  onClick={() => navigate('/dashboard')}
                  className="hover:text-black transition-colors flex items-center gap-2"
                >
                  Dashboard
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button onClick={onAuthClick} className="hover:text-black transition-colors">
                  Log in
                </button>
              )}
              <button
                onClick={handleGetStarted}
                className="bg-black text-white px-4 py-2 rounded-full hover:bg-gray-800 transition-all active:scale-95"
              >
                {user ? 'Go to Dashboard' : 'Get Started'}
              </button>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="p-2">
                {isOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-b border-gray-100 px-4 py-6 flex flex-col gap-4"
          >
            <a href="#features" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Features</a>
            <a href="#proof" className="text-lg font-medium" onClick={() => setIsOpen(false)}>Success Stories</a>
            {user ? (
              <button
                onClick={() => { navigate('/dashboard'); setIsOpen(false); }}
                className="text-lg font-medium text-left flex items-center gap-2"
              >
                Dashboard
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => { onAuthClick(); setIsOpen(false); }}
                className="text-lg font-medium text-left"
              >
                Log in
              </button>
            )}
            <button
              onClick={() => { handleGetStarted(); setIsOpen(false); }}
              className="bg-black text-white px-4 py-3 rounded-xl text-center font-medium"
            >
              {user ? 'Go to Dashboard' : 'Get Started'}
            </button>
          </motion.div>
        )}
      </nav>
    </>
  );
};

const Hero = ({ onAuthClick }: { onAuthClick: () => void }) => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden dotted-grid min-h-[90vh] flex items-center">
      {/* Subtle Background Animation */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 animate-slow-pan" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gray-100 rounded-full blur-3xl opacity-50 animate-slow-pan" style={{ animationDelay: '-10s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-gray-100 text-xs font-mono font-medium text-gray-600 mb-6 border border-gray-200">
            AI-POWERED GROWTH SYSTEMS
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-[1.1]">
            The Future of Dentistry <br />
            <span className="text-gray-400">is Intelligent.</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Scale your practice by 40% with automated patient acquisition and AI-driven diagnostics. Proven systems for modern clinics.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onAuthClick}
              className="w-full sm:w-auto bg-black text-white px-8 py-4 rounded-full font-medium text-lg flex items-center justify-center gap-2 hover:bg-gray-800 transition-all active:scale-95 group"
            >
              Book Your AI Audit
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto bg-white text-black border border-gray-200 px-8 py-4 rounded-full font-medium text-lg hover:bg-gray-50 transition-all active:scale-95">
              View Case Studies
            </button>
          </div>
        </motion.div>

        {/* Visual Proof / Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-100 pt-12"
        >
          {[
            { label: 'Growth', value: '40%+' },
            { label: 'Clinics', value: '500+' },
            { label: 'Patients', value: '1.2M' },
            { label: 'ROI', value: '12x' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500 font-mono uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const ValueProposition = () => {
  const features = [
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Automated Scheduling",
      description: "AI agents that handle patient inquiries and bookings 24/7, ensuring your calendar is always full without lifting a finger."
    },
    {
      icon: <Stethoscope className="w-6 h-6" />,
      title: "AI Diagnostic Support",
      description: "Enhance precision and patient trust with AI-powered imaging analysis that identifies potential issues with 99% accuracy."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Revenue Optimization",
      description: "Smart billing and follow-up systems that recover lost revenue and maximize the lifetime value of every patient."
    }
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold tracking-tight mb-6">
              Proven AI systems that handle the busy work so you can focus on the smile.
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              We don't just provide software; we implement end-to-end growth engines tailored for the dental industry.
            </p>
            <ul className="space-y-4">
              {["Seamless Integration", "HIPAA Compliant", "Real-time Analytics"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 font-medium">
                  <CheckCircle2 className="text-black w-5 h-5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Questionnaire = () => {
  const [step, setStep] = React.useState(1);
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    leadValue: '',
    subscribers: '',
    emailsPerWeek: ''
  });
  const [result, setResult] = React.useState<number | null>(null);

  const calculateLoss = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(formData.leadValue) || 0;
    const subs = parseFloat(formData.subscribers) || 0;
    const sent = parseFloat(formData.emailsPerWeek) || 0;

    const potentialConv = 0.02;
    let currentConv = 0;
    if (sent > 0) currentConv = Math.min(0.02, (sent / 4) * 0.015);

    const monthlyLoss = (subs * (potentialConv - currentConv)) * val;
    setResult(Math.max(0, Math.round(monthlyLoss)));
    setStep(3);
  };

  return (
    <section id="calculator" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            The Cost of <span className="text-gray-400 italic underline decoration-gray-200">Silence</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Find out exactly how much revenue your practice is leaving on the table every month by not having optimized AI systems.
          </p>
        </div>

        <div className="glass-card p-8 md:p-12 rounded-3xl shadow-2xl shadow-gray-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gray-100">
            <motion.div
              className="h-full bg-black"
              initial={{ width: "0%" }}
              animate={{ width: `${(step / 3) * 100}%` }}
            />
          </div>

          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-mono uppercase tracking-wider text-gray-500">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    className="w-full p-4 rounded-xl border border-gray-200 focus:border-black focus:ring-0 transition-all outline-none"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-mono uppercase tracking-wider text-gray-500">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="john@clinic.com"
                    className="w-full p-4 rounded-xl border border-gray-200 focus:border-black focus:ring-0 transition-all outline-none"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-mono uppercase tracking-wider text-gray-500">Phone Number (Optional)</label>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  className="w-full p-4 rounded-xl border border-gray-200 focus:border-black focus:ring-0 transition-all outline-none"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <button
                disabled={!formData.name || !formData.email}
                onClick={() => setStep(2)}
                className="w-full bg-black text-white py-5 rounded-xl font-bold text-lg hover:bg-gray-800 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next Step
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.form
              onSubmit={calculateLoss}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <label className="text-sm font-mono uppercase tracking-wider text-gray-500">Average Value Per Lead ($)</label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 500"
                  className="w-full p-4 rounded-xl border border-gray-200 focus:border-black focus:ring-0 transition-all outline-none"
                  value={formData.leadValue}
                  onChange={(e) => setFormData({...formData, leadValue: e.target.value})}
                />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-mono uppercase tracking-wider text-gray-500">Email Subscribers</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 1200"
                    className="w-full p-4 rounded-xl border border-gray-200 focus:border-black focus:ring-0 transition-all outline-none"
                    value={formData.subscribers}
                    onChange={(e) => setFormData({...formData, subscribers: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-mono uppercase tracking-wider text-gray-500">Emails Sent Per Week</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 0"
                    className="w-full p-4 rounded-xl border border-gray-200 focus:border-black focus:ring-0 transition-all outline-none"
                    value={formData.emailsPerWeek}
                    onChange={(e) => setFormData({...formData, emailsPerWeek: e.target.value})}
                  />
                </div>
              </div>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 bg-gray-100 text-black py-5 rounded-xl font-bold text-lg hover:bg-gray-200 transition-all active:scale-[0.98]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-[2] bg-black text-white py-5 rounded-xl font-bold text-lg hover:bg-gray-800 transition-all active:scale-[0.98]"
                >
                  Calculate My Loss
                </button>
              </div>
            </motion.form>
          )}

          {step === 3 && result !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <div className="text-sm font-mono uppercase tracking-widest text-gray-500 mb-4">Your Estimated Monthly Revenue Loss</div>
              <div className="text-6xl md:text-8xl font-bold mb-8 text-red-600 tracking-tighter">
                ${result.toLocaleString()}
              </div>
              <p className="text-gray-600 text-lg mb-10 max-w-md mx-auto">
                Based on your data, you are missing out on approximately <span className="font-bold text-black">${(result * 12).toLocaleString()}</span> per year by not utilizing automated AI growth systems.
              </p>
              <button
                onClick={onAuthClick}
                className="bg-black text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-gray-800 transition-all active:scale-95 shadow-xl shadow-gray-200"
              >
                Stop The Bleeding Now
              </button>
              <button
                onClick={() => setStep(1)}
                className="block mx-auto mt-6 text-sm text-gray-400 hover:text-black transition-colors"
              >
                Recalculate
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Dr. Sarah Chen",
      role: "Founder, BrightSmile Clinic",
      content: "The progress tracker is fantastic. It's motivating to see how much I've improved over time. The app has a great mix of features.",
      rating: 4.9,
      logo: "https://picsum.photos/seed/hulu/100/40"
    },
    {
      name: "Dr. Michael Ross",
      role: "Lead Dentist, Metro Dental",
      content: "Implementing their AI scheduling system was a game changer. We saw a 30% increase in bookings within the first month.",
      rating: 5.0,
      logo: "https://picsum.photos/seed/disney/100/40"
    },
    {
      name: "Dr. Elena Vance",
      role: "Vance Orthodontics",
      content: "The diagnostic support tool has significantly increased patient trust. Showing them AI-verified results makes a huge difference.",
      rating: 4.8,
      logo: "https://picsum.photos/seed/prime/100/40"
    }
  ];

  return (
    <section id="proof" className="py-24 bg-gray-50/50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight mb-4">Our Trusted <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-lg">Clinics</span></h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our mission is to drive progress and enhance the lives of our customers by delivering superior products and services that exceed expectations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative"
            >
              <div className="flex justify-between items-start mb-6">
                <img src={t.logo} alt="Logo" className="h-6 grayscale opacity-50" referrerPolicy="no-referrer" />
                <div className="flex items-center gap-1 text-sm font-bold">
                  {t.rating} <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                </div>
              </div>
              <p className="text-gray-600 mb-8 italic">"{t.content}"</p>
              <div>
                <div className="font-bold">{t.name}</div>
                <div className="text-sm text-gray-500">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = ({ onAuthClick }: { onAuthClick: () => void }) => {
  return (
    <section id="cta" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-black z-0" />
      <div className="absolute inset-0 opacity-20 dotted-grid invert z-0" />

      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-8">
            Ready to scale your <br /> practice to the next level?
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Join the 500+ clinics already using our AI systems to dominate their local markets.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onAuthClick}
              className="w-full sm:w-auto bg-white text-black px-10 py-5 rounded-full font-bold text-xl hover:bg-gray-100 transition-all active:scale-95"
            >
              Book Your Free AI Audit
            </button>
            <button className="w-full sm:w-auto text-white border border-white/20 px-10 py-5 rounded-full font-bold text-xl hover:bg-white/10 transition-all active:scale-95">
              Contact Sales
            </button>
          </div>
          <p className="mt-8 text-gray-500 text-sm font-mono">
            NO CREDIT CARD REQUIRED • 15 MINUTE CALL
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
            <Stethoscope className="text-white w-4 h-4" />
          </div>
          <span className="font-bold tracking-tight text-lg">DENTIST<span className="text-gray-400">AI</span></span>
        </div>

        <div className="flex gap-8 text-sm text-gray-500">
          <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-black transition-colors">Cookies</a>
        </div>

        <div className="text-sm text-gray-400 font-mono">
          © 2026 DENTISTAI SYSTEMS. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
};

export default LandingPage;
