import { useParams, useNavigate } from 'react-router-dom';
import { useProject, useProjectMembers, useSubmitProject, useApproveProject, useRejectProject, useDeleteProject } from '@/hooks/useProjects';
import { useAuth } from '@/context/AuthContext';
import StatusBadge from '@/components/StatusBadge';
import { motion } from 'framer-motion';
import ArrowBack from '@mui/icons-material/ArrowBack';
import Group from '@mui/icons-material/Group';
import Person from '@mui/icons-material/Person';
import CheckCircle from '@mui/icons-material/CheckCircle';
import Cancel from '@mui/icons-material/Cancel';
import CalendarToday from '@mui/icons-material/CalendarToday';
import Send from '@mui/icons-material/Send';
import Delete from '@mui/icons-material/Delete';
import StarRounded from '@mui/icons-material/StarRounded';
import { Skeleton, TextField, Button, CircularProgress, Avatar } from '@mui/material';
import { useState } from 'react';
import { toast } from 'sonner';

const ProjectDetailPage = () => {
  const { id } = useParams();
  const { data: project, isLoading }        = useProject(id || '');
  const { data: membersData, isLoading: membersLoading } = useProjectMembers(id || '');
  const { user } = useAuth();
  const navigate = useNavigate();
  const [remarks, setRemarks] = useState('');

  const approveMut = useApproveProject();
  const rejectMut  = useRejectProject();
  const submitMut  = useSubmitProject();
  const deleteMut  = useDeleteProject();

  // Leader can delete their own project at any status
  const isLeader   = user?.id === project?.leader?.id;
  const canSubmit  = isLeader && project?.status === 'DRAFT';
  const canDelete  = isLeader; // delete allowed at any time

  // Guide sees SUBMITTED projects; HOD sees GUIDE_APPROVED projects
  const canApprove =
    (user?.role === 'GUIDE' && project?.status === 'SUBMITTED') ||
    (user?.role === 'HOD'   && project?.status === 'GUIDE_APPROVED');

  const handleSubmit = () => {
    if (!id) return;
    submitMut.mutate(id, {
      onSuccess: () => toast.success('Project submitted for review!'),
      onError:   (err) => toast.error(err.message || 'Failed to submit project'),
    });
  };

  const handleApprove = () => {
    if (!id) return;
    approveMut.mutate({ id, remarks, role: user?.role }, {
      onSuccess: () => { toast.success('Project approved!'); navigate('/dashboard'); },
      onError:   (err) => toast.error(err.message || 'Failed to approve project'),
    });
  };

  const handleReject = () => {
    if (!id || !remarks.trim()) { toast.error('Please add remarks for rejection'); return; }
    rejectMut.mutate({ id, remarks, role: user?.role }, {
      onSuccess: () => { toast.success('Project rejected'); navigate('/dashboard'); },
      onError:   (err) => toast.error(err.message || 'Failed to reject project'),
    });
  };

  const handleDelete = () => {
    if (!id) return;
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    deleteMut.mutate(id, {
      onSuccess: () => { toast.success('Project deleted'); navigate('/projects'); },
      onError:   (err) => toast.error(err.message || 'Failed to delete project'),
    });
  };

  if (isLoading) {
    return (
      <div className="page-container space-y-4">
        <Skeleton variant="rounded" height={200} sx={{ borderRadius: '0.75rem' }} />
        <Skeleton variant="rounded" height={150} sx={{ borderRadius: '0.75rem' }} />
      </div>
    );
  }

  if (!project) {
    return <div className="page-container text-center py-20 text-muted-foreground">Project not found.</div>;
  }

  const statusOrder  = ['DRAFT', 'SUBMITTED', 'GUIDE_APPROVED', 'HOD_APPROVED'];
  const currentIndex = ['GUIDE_REJECTED','HOD_REJECTED'].includes(project.status)
    ? statusOrder.indexOf('SUBMITTED') // rejected stays at submitted step
    : statusOrder.indexOf(project.status);
  const timelineSteps = [
    { label: 'Project Created',            done: currentIndex >= 0 },
    { label: 'Submitted for Guide Review', done: currentIndex >= 1 },
    { label: 'Approved by Guide',          done: currentIndex >= 2 },
    { label: 'Approved by HOD',            done: currentIndex >= 3 },
  ];

  // Members fetched from /projects/{id}/members → { projectId, members: [{studentId, name, role}] }
  const members = membersData?.members || [];

  const initials = (name) => name?.split(' ').map(n => n[0]).join('').toUpperCase() || '?';

  return (
    <div className="page-container space-y-6">
      <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowBack sx={{ fontSize: 18 }} /> Back
      </button>

      {/* Header card */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-xl border border-border p-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl font-display font-bold text-foreground">{project.title}</h1>
            <p className="text-muted-foreground text-sm mt-2">{project.description}</p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <StatusBadge status={project.status} />
            {canSubmit && (
              <Button
                variant="contained" size="small" onClick={handleSubmit}
                disabled={submitMut.isPending}
                startIcon={submitMut.isPending ? <CircularProgress size={14} color="inherit" /> : <Send />}
                sx={{ textTransform: 'none', borderRadius: '0.5rem', bgcolor: 'hsl(217, 91%, 50%)', '&:hover': { bgcolor: 'hsl(217, 91%, 43%)' } }}
              >
                Submit
              </Button>
            )}
            {canDelete && (
              <Button
                variant="outlined" size="small" color="error" onClick={handleDelete}
                disabled={deleteMut.isPending}
                startIcon={<Delete />}
                sx={{ textTransform: 'none', borderRadius: '0.5rem' }}
              >
                Delete
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
            <Person sx={{ fontSize: 20 }} className="text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Leader</p>
              <p className="text-sm font-medium text-foreground">{project.leader?.name || '—'}</p>
              {project.leader?.enrollmentNo && <p className="text-xs text-muted-foreground">{project.leader.enrollmentNo}</p>}
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
            <Person sx={{ fontSize: 20 }} className="text-accent" />
            <div>
              <p className="text-xs text-muted-foreground">Guide</p>
              <p className="text-sm font-medium text-foreground">{project.guide?.name || 'Not assigned'}</p>
              {project.guide?.email && <p className="text-xs text-muted-foreground">{project.guide.email}</p>}
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
            <CalendarToday sx={{ fontSize: 20 }} className="text-info" />
            <div>
              <p className="text-xs text-muted-foreground">Created</p>
              <p className="text-sm font-medium text-foreground">{new Date(project.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Team Members — fetched from GET /projects/{id}/members */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
          <Group sx={{ fontSize: 20 }} />
          Team Members{members.length > 0 ? ` (${members.length})` : ''}
        </h3>

        {membersLoading ? (
          <div className="space-y-2">
            {[1, 2].map(i => <Skeleton key={i} variant="rounded" height={56} sx={{ borderRadius: '0.5rem' }} />)}
          </div>
        ) : members.length === 0 ? (
          <p className="text-sm text-muted-foreground">No members found.</p>
        ) : (
          <div className="space-y-2">
            {members.map((member) => (
              <motion.div
                key={member.studentId}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 border border-border/50"
              >
                <Avatar
                  sx={{
                    width: 38, height: 38,
                    bgcolor: member.role === 'LEADER' ? 'hsl(217, 91%, 50%)' : 'hsl(262, 80%, 55%)',
                    fontSize: 14, fontWeight: 700
                  }}
                >
                  {initials(member.name)}
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{member.name}</p>
                </div>
                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold
                  ${member.role === 'LEADER'
                    ? 'bg-primary/15 text-primary'
                    : 'bg-muted text-muted-foreground'}`}
                >
                  {member.role === 'LEADER' && <StarRounded sx={{ fontSize: 12 }} />}
                  {member.role}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Approval Timeline */}
      <div className="bg-card rounded-xl border border-border p-6">
        <h3 className="font-display font-semibold text-foreground mb-6">Approval Timeline</h3>
        <div className="space-y-4">
          {timelineSteps.map((step, i) => (
            <div key={i} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center
                  ${project.status === 'REJECTED' && i >= currentIndex + 1
                    ? 'bg-destructive/20 text-destructive'
                    : step.done
                      ? 'bg-success text-success-foreground'
                      : 'bg-secondary text-muted-foreground'}`}
                >
                  {step.done ? <CheckCircle sx={{ fontSize: 16 }} /> : <span className="text-xs font-bold">{i + 1}</span>}
                </div>
                {i < timelineSteps.length - 1 && (
                  <div className={`w-0.5 flex-1 mt-1 ${step.done ? 'bg-success' : 'bg-border'}`} />
                )}
              </div>
              <div className="pb-4">
                <p className={`text-sm font-medium ${step.done ? 'text-foreground' : 'text-muted-foreground'}`}>
                  {step.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Approve / Reject panel — visible to Guide and HOD when appropriate */}
      {canApprove && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-xl border border-border p-6">
          <h3 className="font-display font-semibold text-foreground mb-1">Review Project</h3>
          <p className="text-xs text-muted-foreground mb-4">
            {user?.role === 'GUIDE'
              ? 'As the assigned guide, approve or reject this project submission.'
              : 'As HOD, give your final approval decision on this guide-approved project.'}
          </p>
          <TextField
            fullWidth multiline rows={3}
            label="Remarks (optional for approval, required for rejection)"
            value={remarks}
            onChange={e => setRemarks(e.target.value)}
            placeholder="Add your review comments..."
            sx={{ '& .MuiOutlinedInput-root': { borderRadius: '0.75rem' }, mb: 3 }}
          />
          <div className="flex gap-3">
            <Button
              variant="contained" onClick={handleApprove}
              disabled={approveMut.isPending}
              startIcon={approveMut.isPending ? <CircularProgress size={16} color="inherit" /> : <CheckCircle />}
              sx={{ textTransform: 'none', borderRadius: '0.75rem', bgcolor: 'hsl(142, 71%, 45%)', '&:hover': { bgcolor: 'hsl(142, 71%, 38%)' } }}
            >
              {approveMut.isPending ? 'Approving...' : 'Approve'}
            </Button>
            <Button
              variant="outlined" onClick={handleReject}
              disabled={rejectMut.isPending}
              startIcon={rejectMut.isPending ? <CircularProgress size={16} /> : <Cancel />}
              sx={{ textTransform: 'none', borderRadius: '0.75rem', color: 'hsl(0,84%,60%)', borderColor: 'hsl(0,84%,60%)', '&:hover': { borderColor: 'hsl(0,84%,50%)' } }}
            >
              {rejectMut.isPending ? 'Rejecting...' : 'Reject'}
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ProjectDetailPage;
