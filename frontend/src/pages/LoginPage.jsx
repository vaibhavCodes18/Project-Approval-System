import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { TextField, Button, CircularProgress, Alert } from '@mui/material';
import Assignment from '@mui/icons-material/Assignment';
import Email from '@mui/icons-material/Email';
import Lock from '@mui/icons-material/Lock';
import ArrowForward from '@mui/icons-material/ArrowForward';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left side - branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 rounded-full bg-primary-foreground/20 blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-accent/30 blur-3xl" />
        </div>
        <div className="relative z-10 flex flex-col justify-center px-16">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center backdrop-blur-sm">
                <Assignment className="text-primary-foreground" sx={{ fontSize: 28 }} />
              </div>
              <span className="font-display text-2xl font-bold text-primary-foreground">ProjectHub</span>
            </div>
            <h1 className="text-4xl font-display font-bold text-primary-foreground mb-4 leading-tight">
              Streamline Your<br />Project Approvals
            </h1>
            <p className="text-lg text-primary-foreground/70 max-w-md">
              Manage project submissions, reviews, and approvals in one seamless workflow. Built for students, guides, and department heads.
            </p>
            <div className="flex gap-8 mt-12">
              {[['500+', 'Projects'], ['50+', 'Guides'], ['99%', 'Approval Rate']].map(([val, label]) => (
                <div key={label}>
                  <div className="text-2xl font-display font-bold text-primary-foreground">{val}</div>
                  <div className="text-sm text-primary-foreground/60">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right side - form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Assignment className="text-primary-foreground" sx={{ fontSize: 20 }} />
            </div>
            <span className="font-display text-xl font-bold text-foreground">ProjectHub</span>
          </div>

          <h2 className="text-2xl font-display font-bold text-foreground mb-1">Welcome back</h2>
          <p className="text-muted-foreground mb-8">Sign in to your account to continue</p>

          {error && <Alert severity="error" sx={{ mb: 3, borderRadius: '0.75rem' }}>{error}</Alert>}

          <form onSubmit={handleSubmit} className="space-y-5">
            <TextField
              fullWidth
              label="Email Address"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              slotProps={{ input: { startAdornment: <Email sx={{ mr: 1, color: 'hsl(220, 9%, 46%)' }} fontSize="small" /> } }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: '0.75rem' } }}
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              slotProps={{ input: { startAdornment: <Lock sx={{ mr: 1, color: 'hsl(220, 9%, 46%)' }} fontSize="small" /> } }}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: '0.75rem' } }}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              endIcon={loading ? <CircularProgress size={18} color="inherit" /> : <ArrowForward />}
              sx={{
                py: 1.5,
                borderRadius: '0.75rem',
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '0.95rem',
                bgcolor: 'hsl(217, 91%, 50%)',
                '&:hover': { bgcolor: 'hsl(217, 91%, 43%)' },
                boxShadow: '0 4px 14px 0 hsl(217 91% 50% / 0.3)',
              }}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{' '}
            <Link to="/signup" className="font-semibold text-primary hover:underline">Sign up</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
