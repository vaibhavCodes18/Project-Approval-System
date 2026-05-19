import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { Avatar } from '@mui/material';
import Email from '@mui/icons-material/Email';
import Badge from '@mui/icons-material/Badge';
import School from '@mui/icons-material/School';
import WorkOutlined from '@mui/icons-material/WorkOutlined';

const ProfilePage = () => {
  const { user } = useAuth();

  const roleLabels = { STUDENT: 'Student', GUIDE: 'Guide', HOD: 'Head of Department' };


  const details = [
    { label: 'Email', value: user?.email, icon: Email },
    { label: 'Role', value: roleLabels[user?.role] || user?.role, icon: Badge },
    { label: 'Department', value: user?.department || 'N/A', icon: School },
    { label: 'Enrollment No', value: user?.enrollmentNo || 'N/A', icon: WorkOutlined },
    ...(user?.specialization ? [{ label: 'Specialization', value: user.specialization, icon: WorkOutlined }] : []),
  ];

  return (
    <div className="page-container max-w-2xl">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        {/* Profile header */}
        <div className="bg-card rounded-xl border border-border p-8 text-center">
          <Avatar sx={{ width: 80, height: 80, mx: 'auto', mb: 2, bgcolor: 'hsl(217, 91%, 50%)', fontSize: 28, fontWeight: 700 }}>
            {user?.name?.split(' ').map((n) => n[0]).join('')}
          </Avatar>
          <h1 className="text-xl font-display font-bold text-foreground">{user?.name}</h1>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary mt-2">
            {roleLabels[user?.role] || user?.role}
          </span>
        </div>

        {/* Details */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="font-display font-semibold text-foreground mb-4">Profile Details</h3>
          <div className="space-y-4">
            {details.map(d => (
              <div key={d.label} className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <d.icon sx={{ fontSize: 20 }} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{d.label}</p>
                  <p className="text-sm font-medium text-foreground">{d.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProfilePage;
