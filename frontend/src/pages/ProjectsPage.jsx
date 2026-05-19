import { useMyProjects, useGuideProjects, useHodProjects } from '@/hooks/useProjects';
import { useAuth } from '@/context/AuthContext';
import StatusBadge from '@/components/StatusBadge';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Add from '@mui/icons-material/Add';
import Search from '@mui/icons-material/Search';
import FilterList from '@mui/icons-material/FilterList';
import { Skeleton, Chip } from '@mui/material';
import { useState } from 'react';

// Role-specific hook selector — each role fetches from their own dedicated endpoint
const useRoleProjects = (role) => {
  const student = useMyProjects();
  const guide   = useGuideProjects();
  const hod     = useHodProjects();

  if (role === 'GUIDE') return guide;
  if (role === 'HOD')   return hod;
  return student; // default STUDENT
};

const roleConfig = {
  STUDENT: { title: 'My Projects',            subtitle: 'Projects you are part of',                     showCreate: true  },
  GUIDE:   { title: 'Assigned Projects',       subtitle: 'Projects assigned to you for review',           showCreate: false },
  HOD:     { title: 'Projects for Approval',   subtitle: 'Guide-approved projects awaiting HOD decision', showCreate: false },
};

const ProjectsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch]   = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const { data: projects = [], isLoading } = useRoleProjects(user?.role);
  const config = roleConfig[user?.role] || roleConfig.STUDENT;

  // Unique statuses from current data for filter chips
  const allStatuses = ['ALL', ...new Set(projects.map(p => p.status))];

  const filtered = projects.filter(p => {
    const matchSearch =
      p.title?.toLowerCase().includes(search.toLowerCase()) ||
      p.leader?.name?.toLowerCase().includes(search.toLowerCase()) ||
      p.guide?.name?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'ALL' || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const statusLabel = {
    DRAFT:             'Draft',
    SUBMITTED:         'Submitted',
    APPROVED_BY_GUIDE: 'Guide Approved',
    APPROVED:          'Approved',
    REJECTED:          'Rejected',
  };

  if (isLoading) {
    return (
      <div className="page-container space-y-4">
        <Skeleton variant="text" width={200} height={36} />
        {[1, 2, 3].map(i => (
          <Skeleton key={i} variant="rounded" height={100} sx={{ borderRadius: '0.75rem' }} />
        ))}
      </div>
    );
  }

  return (
    <div className="page-container space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">{config.title}</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {config.subtitle} · <span className="font-medium">{projects.length} total</span>
          </p>
        </div>
        {config.showCreate && (
          <button
            id="create-project-btn"
            onClick={() => navigate('/projects/create')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Add sx={{ fontSize: 18 }} /> New Project
          </button>
        )}
      </div>

      {/* Search + Status filter */}
      <div className="space-y-3">
        <div className="relative">
          <Search sx={{ fontSize: 20 }} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            id="project-search"
            type="text"
            placeholder="Search by title, leader or guide..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        {/* Status filter chips */}
        {allStatuses.length > 2 && (
          <div className="flex flex-wrap items-center gap-2">
            <FilterList sx={{ fontSize: 16 }} className="text-muted-foreground" />
            {allStatuses.map(s => (
              <Chip
                key={s}
                label={s === 'ALL' ? 'All' : (statusLabel[s] || s)}
                size="small"
                onClick={() => setStatusFilter(s)}
                variant={statusFilter === s ? 'filled' : 'outlined'}
                sx={{
                  cursor: 'pointer',
                  fontWeight: statusFilter === s ? 700 : 400,
                  borderRadius: '0.5rem',
                  bgcolor: statusFilter === s ? 'hsl(217,91%,50%)' : 'transparent',
                  color:   statusFilter === s ? '#fff' : undefined,
                  borderColor: statusFilter === s ? 'hsl(217,91%,50%)' : undefined,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Project list */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-lg font-medium">No projects found</p>
            <p className="text-sm mt-1">
              {search || statusFilter !== 'ALL'
                ? 'Try adjusting your search or filter.'
                : config.showCreate
                  ? 'Create your first project to get started!'
                  : 'No projects have been assigned yet.'}
            </p>
          </div>
        ) : (
          filtered.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => navigate(`/projects/${project.id}`)}
              className="bg-card rounded-xl border border-border p-5 cursor-pointer hover:shadow-md transition-all hover:border-primary/30 group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{project.description}</p>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-3 text-xs text-muted-foreground">
                    <span>
                      Leader: <span className="font-medium text-foreground">{project.leader?.name || '—'}</span>
                    </span>
                    <span>·</span>
                    <span>
                      Guide: <span className="font-medium text-foreground">{project.guide?.name || 'Not assigned'}</span>
                    </span>
                    <span>·</span>
                    <span>{project.teamSize || 1} member{project.teamSize !== 1 ? 's' : ''}</span>
                    <span>·</span>
                    <span>{new Date(project.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex-shrink-0 flex items-center gap-2">
                  <StatusBadge status={project.status} />
                  {/* HOD nudge: show action hint */}
                  {user?.role === 'HOD' && project.status === 'GUIDE_APPROVED' && (
                    <span className="text-xs font-semibold text-warning bg-warning/10 px-2 py-1 rounded-md">
                      Action needed
                    </span>
                  )}
                  {/* Guide nudge */}
                  {user?.role === 'GUIDE' && project.status === 'SUBMITTED' && (
                    <span className="text-xs font-semibold text-warning bg-warning/10 px-2 py-1 rounded-md">
                      Review pending
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProjectsPage;
