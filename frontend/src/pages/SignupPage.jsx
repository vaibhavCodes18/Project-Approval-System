import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { TextField, Button, CircularProgress, Alert, MenuItem } from '@mui/material';
import Assignment from '@mui/icons-material/Assignment';
import Email from '@mui/icons-material/Email';
import Lock from '@mui/icons-material/Lock';
import Person from '@mui/icons-material/Person';
import Badge from '@mui/icons-material/Badge';
import School from '@mui/icons-material/School';
import ArrowForward from '@mui/icons-material/ArrowForward';
import { toast } from 'sonner';

const SignupPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    enrollmentNo: '',
    department: 'Computer Science',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const departments = [
    'Computer Science',
    'Information Technology',
    'Electronics',
    'Mechanical',
    'Civil',
    'Electrical',
  ];

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await register({
        name: form.name,
        email: form.email,
        password: form.password,
        enrollmentNo: form.enrollmentNo,
        department: form.department,
      });
      toast.success("Registration successful! Please verify your email.");
      navigate('/login');
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const inputSx = { '& .MuiOutlinedInput-root': { borderRadius: '0.75rem' } };
  const adornmentColor = 'hsl(220, 9%, 46%)';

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
              Join the<br />Community
            </h1>
            <p className="text-lg text-primary-foreground/70 max-w-md">
              Create your student account to start submitting projects, collaborating with your team, and tracking approvals.
            </p>
            <div className="flex gap-8 mt-12">
              {[['Easy', 'Registration'], ['Fast', 'Approvals'], ['Team', 'Collaboration']].map(([val, label]) => (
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
      <div className="flex-1 flex items-center justify-center p-8 overflow-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-6">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Assignment className="text-primary-foreground" sx={{ fontSize: 20 }} />
            </div>
            <span className="font-display text-xl font-bold text-foreground">ProjectHub</span>
          </div>

          <h2 className="text-2xl font-display font-bold text-foreground mb-1">Create an account</h2>
          <p className="text-muted-foreground mb-6">Register as a new student to get started</p>

          {error && <Alert severity="error" sx={{ mb: 3, borderRadius: '0.75rem' }}>{error}</Alert>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <TextField
              fullWidth label="Full Name" value={form.name} onChange={e => update('name', e.target.value)} required
              slotProps={{ input: { startAdornment: <Person sx={{ mr: 1, color: adornmentColor }} fontSize="small" /> } }}
              sx={inputSx}
            />
            <TextField
              fullWidth label="Email Address" type="email" value={form.email} onChange={e => update('email', e.target.value)} required
              slotProps={{ input: { startAdornment: <Email sx={{ mr: 1, color: adornmentColor }} fontSize="small" /> } }}
              sx={inputSx}
            />
            <div className="grid grid-cols-2 gap-3">
              <TextField
                fullWidth label="Enrollment No." value={form.enrollmentNo} onChange={e => update('enrollmentNo', e.target.value)} required
                slotProps={{ input: { startAdornment: <Badge sx={{ mr: 1, color: adornmentColor }} fontSize="small" /> } }}
                sx={inputSx}
              />
              <TextField
                fullWidth select label="Department" value={form.department} onChange={e => update('department', e.target.value)}
                slotProps={{ input: { startAdornment: <School sx={{ mr: 1, color: adornmentColor }} fontSize="small" /> } }}
                sx={inputSx}
              >
                {departments.map(d => <MenuItem key={d} value={d}>{d}</MenuItem>)}
              </TextField>
            </div>
            <TextField
              fullWidth label="Password" type="password" value={form.password} onChange={e => update('password', e.target.value)} required
              slotProps={{ input: { startAdornment: <Lock sx={{ mr: 1, color: adornmentColor }} fontSize="small" /> } }}
              sx={inputSx}
              helperText="Minimum 6 characters"
            />
            <TextField
              fullWidth label="Confirm Password" type="password" value={form.confirmPassword} onChange={e => update('confirmPassword', e.target.value)} required
              slotProps={{ input: { startAdornment: <Lock sx={{ mr: 1, color: adornmentColor }} fontSize="small" /> } }}
              sx={inputSx}
            />

            <Button
              type="submit" fullWidth variant="contained" disabled={loading}
              endIcon={loading ? <CircularProgress size={18} color="inherit" /> : <ArrowForward />}
              sx={{
                py: 1.5, borderRadius: '0.75rem', textTransform: 'none', fontWeight: 600, fontSize: '0.95rem',
                bgcolor: 'hsl(217, 91%, 50%)', '&:hover': { bgcolor: 'hsl(217, 91%, 43%)' },
                boxShadow: '0 4px 14px 0 hsl(217 91% 50% / 0.3)',
              }}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-primary hover:underline">Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default SignupPage;
