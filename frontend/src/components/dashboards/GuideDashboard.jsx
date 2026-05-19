import { useGuideProjects } from '@/hooks/useProjects';
import { motion } from 'framer-motion';
import Assignment from '@mui/icons-material/Assignment';
import CheckCircle from '@mui/icons-material/CheckCircle';
import HourglassTop from '@mui/icons-material/HourglassTop';
import Cancel from '@mui/icons-material/Cancel';
import { Skeleton } from '@mui/material';
import StatusBadge from '@/components/StatusBadge';
import { useNavigate } from 'react-router-dom';

const GuideDashboard = () => {
  const { data: projects = [], isLoading } = useGuideProjects();
  const navigate = useNavigate();

  // Backend statuses after student submits: SUBMITTED → guide approves → APPROVED_BY_GUIDE → HOD approves → APPROVED
  const pending  = projects.filter(p => p.status === 'SUBMITTED');
  const approved = projects.filter(p => ['GUIDE_APPROVED', 'HOD_APPROVED'].includes(p.status));
  const rejected = projects.filter(p => ['GUIDE_REJECTED', 'HOD_REJECTED'].includes(p.status));


  const stats = [
    { label: 'Total Assigned',  value: projects.length,  icon: Assignment,    color: 'bg-primary/10 text-primary' },
    { label: 'Pending Review',  value: pending.length,   icon: HourglassTop,  color: 'bg-warning/10 text-warning' },
    { label: 'Approved',        value: approved.length,  icon: CheckCircle,   color: 'bg-success/10 text-success' },
    { label: 'Rejected',        value: rejected.length,  icon: Cancel,        color: 'bg-destructive/10 text-destructive' },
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
      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">Guide Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Review and manage student project submissions</p>
      </div>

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

      {/* Pending approvals */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-display font-semibold text-foreground mb-4">Pending Approvals ({pending.length})</h3>
        {pending.length === 0 ? (
          <p className="text-muted-foreground text-sm">No pending approvals. All caught up! 🎉</p>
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
                    by {project.leader?.name || '—'} · {project.teamSize || 1} member(s)
                  </p>
                </div>
                <StatusBadge status={project.status} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* All projects */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-display font-semibold text-foreground mb-4">All Assigned Projects</h3>
        <div className="space-y-3">
          {projects.map(project => (
            <div
              key={project.id}
              className="flex items-center justify-between p-4 rounded-lg border border-border/50 hover:border-border cursor-pointer transition-all hover:shadow-sm"
              onClick={() => navigate(`/projects/${project.id}`)}
            >
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-foreground text-sm">{project.title}</h4>
                <p className="text-xs text-muted-foreground mt-0.5">by {project.leader?.name || '—'}</p>
              </div>
              <StatusBadge status={project.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GuideDashboard;
