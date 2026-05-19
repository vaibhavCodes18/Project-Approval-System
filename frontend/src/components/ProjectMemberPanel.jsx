import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Avatar, CircularProgress, MenuItem, Select, FormControl } from '@mui/material';
import PersonAdd from '@mui/icons-material/PersonAdd';
import PersonRemove from '@mui/icons-material/PersonRemove';
import Group from '@mui/icons-material/Group';
import StarRounded from '@mui/icons-material/StarRounded';
import LockOutlined from '@mui/icons-material/LockOutlined';
import {
  useProjectMembers,
  useUnassignedStudents,
  useAddProjectMember,
  useRemoveProjectMember,
} from '@/hooks/useProjects';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

const MAX_MEMBERS = 4;

const initials = (name) =>
  name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase() || '?';

/**
 * ProjectMemberPanel
 * @param {string}  projectId   - the project's id
 * @param {string}  leaderId    - the leader's id (from project.leader.id)
 * @param {string}  status      - project status (add/remove only allowed on DRAFT)
 */
const ProjectMemberPanel = ({ projectId, leaderId, status }) => {
  const { user } = useAuth();
  const [selectedStudentId, setSelectedStudentId] = useState('');

  const { data: membersData, isLoading: membersLoading } = useProjectMembers(projectId);
  const { data: unassigned = [], isLoading: studentsLoading } = useUnassignedStudents();

  const addMut    = useAddProjectMember();
  const removeMut = useRemoveProjectMember();

  const members   = membersData?.members || [];
  const isLeader  = user?.id === leaderId;
  const isDraft   = status === 'DRAFT';
  const canEdit   = isLeader && isDraft;
  const isFull    = members.length >= MAX_MEMBERS;

  // Filter out students who are already in this project
  const memberIds = new Set(members.map((m) => m.studentId));
  const available = unassigned.filter((s) => !memberIds.has(s.id));

  const handleAdd = () => {
    if (!selectedStudentId) { toast.error('Please select a student'); return; }
    addMut.mutate(
      { projectId, studentId: selectedStudentId },
      {
        onSuccess: () => { toast.success('Member added!'); setSelectedStudentId(''); },
        onError: (err) => toast.error(err.message || 'Failed to add member'),
      }
    );
  };

  const handleRemove = (studentId) => {
    removeMut.mutate(
      { projectId, studentId },
      {
        onSuccess: () => toast.success('Member removed'),
        onError: (err) => toast.error(err.message || 'Failed to remove member'),
      }
    );
  };

  return (
    <div className="mt-4 pt-4 border-t border-border/60">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider flex items-center gap-1.5">
          <Group sx={{ fontSize: 14 }} />
          Team Members
          <span className="ml-1 px-1.5 py-0.5 rounded-md bg-secondary text-xs font-bold">
            {members.length}/{MAX_MEMBERS}
          </span>
        </p>
        {!isDraft && (
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <LockOutlined sx={{ fontSize: 12 }} /> Locked after submission
          </span>
        )}
      </div>

      {/* Members list */}
      {membersLoading ? (
        <div className="flex gap-2">
          {[1, 2].map((i) => (
            <div key={i} className="h-8 w-8 rounded-full bg-secondary animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          <AnimatePresence>
            {members.map((member) => (
              <motion.div
                key={member.studentId}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-secondary/30 border border-border/40"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Avatar
                    sx={{
                      width: 28,
                      height: 28,
                      fontSize: 11,
                      fontWeight: 700,
                      bgcolor:
                        member.role === 'LEADER'
                          ? 'hsl(217, 91%, 50%)'
                          : 'hsl(262, 80%, 55%)',
                    }}
                  >
                    {initials(member.name)}
                  </Avatar>
                  <span className="text-sm font-medium text-foreground truncate">
                    {member.name}
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <span
                    className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-xs font-semibold ${
                      member.role === 'LEADER'
                        ? 'bg-primary/15 text-primary'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {member.role === 'LEADER' && <StarRounded sx={{ fontSize: 11 }} />}
                    {member.role}
                  </span>

                  {/* Only leader can remove non-leader members and only if DRAFT */}
                  {canEdit && member.role !== 'LEADER' && (
                    <button
                      onClick={() => handleRemove(member.studentId)}
                      disabled={removeMut.isPending}
                      className="p-1 rounded-md text-destructive hover:bg-destructive/10 transition-colors disabled:opacity-50"
                      title="Remove member"
                    >
                      {removeMut.isPending ? (
                        <CircularProgress size={12} color="inherit" />
                      ) : (
                        <PersonRemove sx={{ fontSize: 14 }} />
                      )}
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Add member — only for leader, only on DRAFT, only if not full */}
      {canEdit && (
        <div className="mt-3">
          {isFull ? (
            <p className="text-xs text-muted-foreground italic">
              Team is full (max {MAX_MEMBERS} members).
            </p>
          ) : (
            <div className="flex gap-2 items-center">
              <FormControl size="small" sx={{ flex: 1 }}>
                <Select
                  displayEmpty
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  disabled={studentsLoading || addMut.isPending}
                  sx={{
                    borderRadius: '0.5rem',
                    fontSize: 13,
                    '& .MuiOutlinedInput-notchedOutline': { borderColor: 'hsl(var(--border))' },
                  }}
                  renderValue={(val) => {
                    if (!val) return <span style={{ color: '#888', fontSize: 13 }}>Select student to add…</span>;
                    return available.find((s) => s.id === val)?.name || val;
                  }}
                >
                  {studentsLoading && (
                    <MenuItem disabled>
                      <CircularProgress size={14} /> &nbsp; Loading…
                    </MenuItem>
                  )}
                  {!studentsLoading && available.length === 0 && (
                    <MenuItem disabled>No unassigned students available</MenuItem>
                  )}
                  {available.map((s) => (
                    <MenuItem key={s.id} value={s.id}>
                      <div>
                        <p className="text-sm font-medium">{s.name}</p>
                        <p className="text-xs text-muted-foreground">{s.enrollmentNo} · {s.department}</p>
                      </div>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <button
                onClick={handleAdd}
                disabled={!selectedStudentId || addMut.isPending}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
              >
                {addMut.isPending ? (
                  <CircularProgress size={12} color="inherit" />
                ) : (
                  <PersonAdd sx={{ fontSize: 14 }} />
                )}
                Add
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectMemberPanel;
