import { useState } from 'react';
import { useHodProjects } from '@/hooks/useProjects';
import { useCreateUser } from '@/hooks/useUsers';
import { motion, AnimatePresence } from 'framer-motion';
import Assignment from '@mui/icons-material/Assignment';
import CheckCircle from '@mui/icons-material/CheckCircle';
import HourglassTop from '@mui/icons-material/HourglassTop';
import Assessment from '@mui/icons-material/Assessment';
import PersonAdd from '@mui/icons-material/PersonAdd';
import Close from '@mui/icons-material/Close';
import School from '@mui/icons-material/School';
import Email from '@mui/icons-material/Email';
import Lock from '@mui/icons-material/Lock';
import Badge from '@mui/icons-material/Badge';
import { Skeleton, CircularProgress } from '@mui/material';
import StatusBadge from '@/components/StatusBadge';
import { useNavigate } from 'react-router-dom';

const DEPARTMENTS = [
  'Computer Science',
  'Information Technology',
  'Electronics',
  'Mechanical',
  'Civil',
  'Electrical',
];

const INITIAL_FORM = { name: '', email: '', department: 'Computer Science', password: '' };

const CreateGuideForm = ({ onClose }) => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [successData, setSuccessData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const createUser = useCreateUser();

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessData(null);

    // Basic validation
    if (!form.name.trim() || !form.email.trim() || !form.department.trim() || !form.password.trim()) {
      setErrorMsg('All fields are required.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    try {
      const result = await createUser.mutateAsync({
        name: form.name.trim(),
        email: form.email.trim(),
        department: form.department.trim(),
        password: form.password,
      });
      setSuccessData(result);
      setForm(INITIAL_FORM);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to create guide. Please try again.');
    }
  };

  const inputClasses = 'w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all duration-200';

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="overflow-hidden"
    >
      <div className="bg-card rounded-xl border border-border p-6 relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
              <PersonAdd sx={{ fontSize: 20 }} className="text-accent" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-foreground">Create New Guide</h3>
              <p className="text-xs text-muted-foreground">Register a new faculty guide for the department</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-secondary/50 hover:bg-destructive/10 hover:text-destructive flex items-center justify-center transition-all duration-200"
            aria-label="Close form"
          >
            <Close sx={{ fontSize: 18 }} />
          </button>
        </div>

        {/* Success Alert */}
        <AnimatePresence>
          {successData && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-5 p-4 rounded-lg bg-success/10 border border-success/20"
            >
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle sx={{ fontSize: 18 }} className="text-success" />
                <span className="text-sm font-semibold text-success">Guide Created Successfully!</span>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-muted-foreground ml-6">
                <span>Name: <span className="text-foreground font-medium">{successData.name}</span></span>
                <span>Email: <span className="text-foreground font-medium">{successData.email}</span></span>
                <span>Department: <span className="text-foreground font-medium">{successData.department}</span></span>
                <span>Role: <span className="text-foreground font-medium">{successData.role}</span></span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error Alert */}
        <AnimatePresence>
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-5 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm flex items-center gap-2"
            >
              <Close sx={{ fontSize: 16 }} />
              {errorMsg}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name */}
            <div className="space-y-1.5">
              <label htmlFor="guide-name" className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                <Badge sx={{ fontSize: 14 }} /> Full Name
              </label>
              <input
                id="guide-name"
                name="name"
                type="text"
                placeholder="e.g. Dr. Sandeep Kumar"
                value={form.name}
                onChange={handleChange}
                className={inputClasses}
                autoComplete="off"
              />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label htmlFor="guide-email" className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                <Email sx={{ fontSize: 14 }} /> Email Address
              </label>
              <input
                id="guide-email"
                name="email"
                type="email"
                placeholder="e.g. sandeep@gmail.com"
                value={form.email}
                onChange={handleChange}
                className={inputClasses}
                autoComplete="off"
              />
            </div>

            {/* Department */}
            <div className="space-y-1.5">
              <label htmlFor="guide-department" className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                <School sx={{ fontSize: 14 }} /> Department
              </label>
              <div className="relative">
                <select
                  id="guide-department"
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  className={`${inputClasses} appearance-none cursor-pointer pr-10`}
                >
                  {DEPARTMENTS.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-muted-foreground">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label htmlFor="guide-password" className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                <Lock sx={{ fontSize: 14 }} /> Password
              </label>
              <input
                id="guide-password"
                name="password"
                type="password"
                placeholder="Min. 6 characters"
                value={form.password}
                onChange={handleChange}
                className={inputClasses}
                autoComplete="new-password"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={createUser.isPending}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-md hover:shadow-lg"
            >
              {createUser.isPending ? (
                <>
                  <CircularProgress size={16} color="inherit" />
                  Creating…
                </>
              ) : (
                <>
                  <PersonAdd sx={{ fontSize: 18 }} />
                  Create Guide
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

const HodDashboard = () => {
  const { data: projects = [], isLoading } = useHodProjects();
  const navigate = useNavigate();
  const [showCreateGuide, setShowCreateGuide] = useState(false);

  // HOD sees projects already APPROVED_BY_GUIDE (i.e., waiting for final approval)
  const pending  = projects.filter(p => p.status === 'GUIDE_APPROVED');
  const approved = projects.filter(p => p.status === 'HOD_APPROVED');


  const stats = [
    { label: 'Total Projects',         value: projects.length,  icon: Assessment,   color: 'bg-primary/10 text-primary' },
    { label: 'Pending Final Approval', value: pending.length,   icon: HourglassTop, color: 'bg-warning/10 text-warning' },
    { label: 'Fully Approved',         value: approved.length,  icon: CheckCircle,  color: 'bg-success/10 text-success' },
    { label: 'Guide Approved',         value: projects.filter(p => ['GUIDE_APPROVED', 'HOD_APPROVED'].includes(p.status)).length, icon: Assignment, color: 'bg-info/10 text-info' },
  ];

  if (isLoading) {
    return (
      <div className="page-container space-y-6">
        <Skeleton variant="text" width={250} height={40} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1,2,3,4].map(i => <Skeleton key={i} variant="rounded" height={120} sx={{ borderRadius: '0.75rem' }} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="page-container space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">HOD Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">Final approval management for department projects</p>
        </div>
        <button
          id="create-guide-btn"
          onClick={() => setShowCreateGuide(prev => !prev)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent/40 transition-all duration-200 shadow-md hover:shadow-lg"
        >
          <PersonAdd sx={{ fontSize: 18 }} />
          {showCreateGuide ? 'Cancel' : 'Create Guide'}
        </button>
      </div>

      {/* Create Guide Form */}
      <AnimatePresence>
        {showCreateGuide && (
          <CreateGuideForm onClose={() => setShowCreateGuide(false)} />
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="stat-card">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground font-medium">{stat.label}</span>
              <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                <stat.icon sx={{ fontSize: 20 }} />
              </div>
            </div>
            <div className="text-3xl font-display font-bold text-foreground">{stat.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Pending final approvals */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-display font-semibold text-foreground mb-4">Pending Final Approvals ({pending.length})</h3>
        {pending.length === 0 ? (
          <p className="text-muted-foreground text-sm">No pending final approvals.</p>
        ) : (
          <div className="space-y-3">
            {pending.map(project => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 cursor-pointer transition-colors"
                onClick={() => navigate(`/projects/${project.id}`)}
              >
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground text-sm">{project.title}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    by {project.leader?.name || '—'} · Guide: {project.guide?.name || '—'}
                  </p>
                </div>
                <StatusBadge status={project.status} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Overview */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-display font-semibold text-foreground mb-4">All Projects Overview</h3>
        <div className="space-y-3">
          {projects.map(project => (
            <div
              key={project.id}
              className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:border-border cursor-pointer transition-all hover:shadow-sm"
              onClick={() => navigate(`/projects/${project.id}`)}
            >
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-foreground text-sm">{project.title}</h4>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {project.leader?.name || '—'} · Guide: {project.guide?.name || '—'}
                </p>
              </div>
              <StatusBadge status={project.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HodDashboard;
