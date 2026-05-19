import { useState } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import Dashboard from '@mui/icons-material/Dashboard';
import Assignment from '@mui/icons-material/Assignment';
import Person from '@mui/icons-material/Person';
import Logout from '@mui/icons-material/Logout';
import Menu from '@mui/icons-material/Menu';
import Close from '@mui/icons-material/Close';
import ChevronRight from '@mui/icons-material/ChevronRight';
import { Avatar, IconButton, Tooltip } from '@mui/material';

const roleLabels = { STUDENT: 'Student', GUIDE: 'Guide', HOD: 'Head of Dept' };
const roleColors = { STUDENT: 'bg-primary', GUIDE: 'bg-accent', HOD: 'bg-success' };

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: Dashboard },
  { label: 'Projects', path: '/projects', icon: Assignment },
  { label: 'Profile', path: '/profile', icon: Person },
];

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <Assignment className="text-primary-foreground" sx={{ fontSize: 20 }} />
              </div>
              <div>
                <h1 className="font-display text-base font-bold text-foreground">ProjectHub</h1>
                <p className="text-xs text-muted-foreground">Approval System</p>
              </div>
            </div>
            <IconButton className="lg:hidden" onClick={() => setSidebarOpen(false)} size="small">
              <Close fontSize="small" />
            </IconButton>
          </div>

          {/* User info */}
          <div className="p-4 mx-3 mt-4 rounded-lg bg-secondary/50">
            <div className="flex items-center gap-3">
              <Avatar sx={{ width: 36, height: 36, bgcolor: 'hsl(217, 91%, 50%)', fontSize: 14, fontWeight: 600 }}>
                {user?.name?.split(' ').map((n) => n[0]).join('')}
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{user?.name}</p>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold text-primary-foreground ${roleColors[user?.role] || 'bg-muted'}`}>
                  {roleLabels[user?.role] || user?.role}
                </span>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 p-3 mt-2 space-y-1">
            {navItems.map(item => {
              const active = location.pathname === item.path || (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
              return (
                <button
                  key={item.path}
                  onClick={() => { navigate(item.path); setSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group ${
                    active
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  }`}
                >
                  <item.icon sx={{ fontSize: 20 }} />
                  <span className="flex-1 text-left">{item.label}</span>
                  {active && <ChevronRight sx={{ fontSize: 16 }} />}
                </button>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="p-3 border-t border-border">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
            >
              <Logout sx={{ fontSize: 20 }} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-xl border-b border-border">
          <div className="flex items-center justify-between px-4 sm:px-6 h-16">
            <div className="flex items-center gap-3">
              <IconButton className="lg:hidden" onClick={() => setSidebarOpen(true)} size="small">
                <Menu />
              </IconButton>
              <h2 className="font-display text-lg font-semibold text-foreground hidden sm:block">
                {navItems.find(n => location.pathname.startsWith(n.path))?.label || 'Dashboard'}
              </h2>
            </div>
            <Tooltip title={user?.email || ''}>
              <Avatar sx={{ width: 34, height: 34, bgcolor: 'hsl(217, 91%, 50%)', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
                {user?.name?.split(' ').map((n) => n[0]).join('')}
              </Avatar>
            </Tooltip>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
