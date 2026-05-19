import { useMyProjects, useDeleteProject } from '@/hooks/useProjects';
import { motion } from 'framer-motion';
import Assignment from '@mui/icons-material/Assignment';
import CheckCircle from '@mui/icons-material/CheckCircle';
import HourglassTop from '@mui/icons-material/HourglassTop';
import Cancel from '@mui/icons-material/Cancel';
import Add from '@mui/icons-material/Add';
import Send from '@mui/icons-material/Send';
import FolderOpen from '@mui/icons-material/FolderOpen';
import NavigateNext from '@mui/icons-material/NavigateNext';
import Delete from '@mui/icons-material/Delete';
import { Skeleton } from '@mui/material';
import StatusBadge from '@/components/StatusBadge';
import ProjectMemberPanel from '@/components/ProjectMemberPanel';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

const statusMap = {
  DRAFT: 0, SUBMITTED: 1, GUIDE_APPROVED: 2, HOD_APPROVED: 3,
};
const progressSteps = ['Submitted', 'Guide Review', 'HOD Review', 'Approved'];

const StudentDashboard = () => {
  const { data: projects = [], isLoading } = useMyProjects();
  const { user } = useAuth();
  const navigate = useNavigate();
  const deleteMut = useDeleteProject();

  const handleDelete = (project) => {
    if (!window.confirm(`Delete "${project.title}"? This cannot be undone.`)) return;
    deleteMut.mutate(project.id, {
      onSuccess: () => toast.success('Project deleted successfully'),
      onError: (err) => toast.error(err.message || 'Failed to delete project'),
    });
  };

  const stats = [
    { label: 'Total Projects', value: projects.length, icon: Assignment, color: 'bg-primary/10 text-primary' },
    { label: 'Approved',  value: projects.filter(p => p.status === 'HOD_APPROVED').length,                              icon: CheckCircle,  color: 'bg-success/10 text-success' },
    { label: 'In Progress', value: projects.filter(p => ['SUBMITTED', 'GUIDE_APPROVED'].includes(p.status)).length,     icon: HourglassTop, color: 'bg-warning/10 text-warning' },
    { label: 'Rejected',  value: projects.filter(p => ['GUIDE_REJECTED', 'HOD_REJECTED'].includes(p.status)).length,    icon: Cancel,       color: 'bg-destructive/10 text-destructive' },
  ];

  // Check if student has an active (non-rejected) project — controls "Create Project" visibility
  const hasActiveProject = projects.some(
    p => !['GUIDE_REJECTED', 'HOD_REJECTED'].includes(p.status)
  );

  if (isLoading) {
    return (
      <div className="page-container space-y-6">
        <Skeleton variant="text" width={250} height={40} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} variant="rounded" height={120} sx={{ borderRadius: '0.75rem' }} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="page-container space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Student Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">Track your project submissions and manage your team</p>
        </div>
        {!hasActiveProject && (
          <button
            onClick={() => navigate('/projects/create')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity flex-shrink-0"
          >
            <Add sx={{ fontSize: 18 }} /> New Project
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="stat-card"
          >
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

      {/* Projects */}
      {projects.length === 0 ? (
        <div className="bg-card rounded-xl border border-border p-12 text-center space-y-3">
          <FolderOpen sx={{ fontSize: 48 }} className="text-muted-foreground mx-auto" />
          <p className="text-lg font-semibold text-foreground">No projects yet</p>
          <p className="text-sm text-muted-foreground">Create your first project to get started!</p>
          <button
            onClick={() => navigate('/projects/create')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity mt-2"
          >
            <Add sx={{ fontSize: 18 }} /> Create Project
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <h2 className="text-lg font-display font-semibold text-foreground">My Projects</h2>
          {projects.map((project, i) => {
            const currentStep = statusMap[project.status] ?? 0;
            const isLeader    = user?.id === project.leader?.id;
            const isDraft     = project.status === 'DRAFT';

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="bg-card rounded-xl border border-border p-5 space-y-4"
              >
                {/* Project header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-foreground">{project.title}</h3>
                      <StatusBadge status={project.status} />
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{project.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Guide: <span className="font-medium">{project.guide?.name || 'Not assigned'}</span>
                      &nbsp;·&nbsp;
                      {new Date(project.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  {/* Action buttons */}
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {isLeader && (
                      <button
                        onClick={() => handleDelete(project)}
                        disabled={deleteMut.isPending}
                        className="p-2 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive disabled:opacity-50"
                        title="Delete project"
                      >
                        <Delete sx={{ fontSize: 18 }} />
                      </button>
                    )}
                    <button
                      onClick={() => navigate(`/projects/${project.id}`)}
                      className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                      title="View details"
                    >
                      <NavigateNext sx={{ fontSize: 20 }} />
                    </button>
                  </div>
                </div>

                {/* Approval Progress — only show if not DRAFT */}
                {project.status !== 'DRAFT' && (
                  <div>
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider mb-2">
                      Approval Progress
                    </p>
                    <div className="flex items-center gap-1.5">
                      {progressSteps.map((step, idx) => {
                        const done = idx < currentStep;
                        const active = idx === currentStep - 1;
                        const rejected = ['GUIDE_REJECTED', 'HOD_REJECTED'].includes(project.status);
                        return (
                          <div key={step} className="flex items-center gap-1.5 flex-1">
                            <div
                              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0
                                ${rejected && idx === currentStep
                                  ? 'bg-destructive text-destructive-foreground'
                                  : done || active
                                    ? 'bg-primary text-primary-foreground'
                                    : 'bg-secondary text-muted-foreground'}`}
                            >
                              {idx + 1}
                            </div>
                            <span className={`text-xs hidden md:block truncate ${done || active ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                              {step}
                            </span>
                            {idx < progressSteps.length - 1 && (
                              <div className={`flex-1 h-0.5 ${done ? 'bg-primary' : 'bg-border'}`} />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* DRAFT action hint */}
                {isDraft && isLeader && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/5 border border-primary/20">
                    <Send sx={{ fontSize: 16 }} className="text-primary" />
                    <p className="text-xs text-primary font-medium">
                      Add your team members below, then go to project details to submit.
                    </p>
                  </div>
                )}

                {/* Member management panel — embedded directly in each project card */}
                <ProjectMemberPanel
                  projectId={project.id}
                  leaderId={project.leader?.id}
                  status={project.status}
                />
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Create another project hint after rejection */}
      {projects.length > 0 && !hasActiveProject && (
        <div className="bg-card rounded-xl border border-border p-5 flex items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-foreground text-sm">Ready to try again?</p>
            <p className="text-xs text-muted-foreground mt-0.5">Your project was rejected. You can now create a new one.</p>
          </div>
          <button
            onClick={() => navigate('/projects/create')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity flex-shrink-0"
          >
            <Add sx={{ fontSize: 16 }} /> New Project
          </button>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
