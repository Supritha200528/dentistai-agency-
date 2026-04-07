import React from 'react';
import { motion } from 'motion/react';
import { Stethoscope, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialView?: 'login' | 'signup';
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, initialView = 'login' }) => {
  const [view, setView] = React.useState(initialView);
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [username, setUsername] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [message, setMessage] = React.useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  // Reset state when modal closes
  React.useEffect(() => {
    if (!isOpen) {
      setEmail('');
      setPassword('');
      setUsername('');
      setMessage(null);
      setView(initialView);
    }
  }, [isOpen, initialView]);

  // Clear message when switching between login/signup
  React.useEffect(() => {
    setMessage(null);
  }, [view]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (view === 'signup') {
      if (!username.trim()) {
        setMessage({ type: 'error', text: 'Username is required' });
        return;
      }
    }

    setIsLoading(true);

    try {
      if (view === 'login') {
        const result = await signIn(email, password);
        if (result.success) {
          setMessage({ type: 'success', text: 'Signed in successfully!' });
          setTimeout(() => {
            onClose();
            navigate('/dashboard');
          }, 1000);
        } else {
          setMessage({ type: 'error', text: result.error || 'Login failed' });
        }
      } else {
        const result = await signUp(email, password, username);
        if (result.success) {
          setMessage({ type: 'success', text: 'Account created! Please check your email to confirm your account.' });
          // Clear form
          setEmail('');
          setPassword('');
          setUsername('');
          // Optionally switch to login view after a delay
          setTimeout(() => {
            setView('login');
            setMessage(null);
          }, 5000);
        } else {
          setMessage({ type: 'error', text: result.error || 'Signup failed' });
        }
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'An unexpected error occurred' });
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100"
      >
        <div className="p-8 md:p-10">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
                <Stethoscope className="text-white w-4 h-4" />
              </div>
              <span className="font-bold tracking-tight">DENTISTAI</span>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <h2 className="text-3xl font-bold tracking-tight mb-2">
            {view === 'login' ? 'Welcome back' : 'Create an account'}
          </h2>
          <p className="text-gray-500 mb-8">
            {view === 'login' ? 'Enter your credentials to access your dashboard.' : 'Join 500+ clinics scaling with AI today.'}
          </p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-wider text-gray-400">Email Address</label>
              <input
                type="email"
                required
                placeholder="name@clinic.com"
                className="w-full p-4 rounded-xl border border-gray-200 focus:border-black focus:ring-0 transition-all outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {view === 'signup' && (
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-gray-400">Username</label>
                <input
                  type="text"
                  required
                  placeholder="dr-sarah"
                  className="w-full p-4 rounded-xl border border-gray-200 focus:border-black focus:ring-0 transition-all outline-none"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            )}
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase tracking-wider text-gray-400">Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full p-4 rounded-xl border border-gray-200 focus:border-black focus:ring-0 transition-all outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {message && (
              <div className={`p-4 rounded-xl text-sm ${message.type === 'error' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-green-50 text-green-600 border border-green-100'}`}>
                {message.text}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition-all active:scale-[0.98] mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {view === 'login' ? 'Signing in...' : 'Creating account...'}
                </span>
              ) : (
                view === 'login' ? 'Sign In' : 'Get Started'
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="text-gray-500 text-sm">
              {view === 'login' ? "Don't have an account?" : "Already have an account?"}
              <button
                onClick={() => setView(view === 'login' ? 'signup' : 'login')}
                className="ml-2 text-black font-bold hover:underline"
              >
                {view === 'login' ? 'Sign up' : 'Log in'}
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthModal;
