import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreateProject } from '@/hooks/useProjects';
import { useGuidesWithProjects } from '@/hooks/useUsers';
import { motion } from 'framer-motion';
import { TextField, Button, CircularProgress, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import ArrowBack from '@mui/icons-material/ArrowBack';
import { toast } from 'sonner';

const CreateProjectPage = () => {
  const navigate = useNavigate();
  const { data: guidesData } = useGuidesWithProjects();
  const guides = guidesData || [];
  
  const createMut = useCreateProject();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [guideId, setGuideId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !guideId) { toast.error('Please fill all fields'); return; }
    createMut.mutate({ title, description, guideId }, {
      onSuccess: () => { toast.success('Project created!'); navigate('/projects'); },
      onError: (err) => { toast.error(err.message || 'Failed to create project'); }
    });
  };

  return (
    <div className="page-container max-w-2xl">
      <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
        <ArrowBack sx={{ fontSize: 18 }} /> Back
      </button>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-foreground mb-1">Create New Project</h1>
        <p className="text-muted-foreground text-sm mb-8">Fill in the details to submit your project for approval</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-card rounded-xl border border-border p-6 space-y-5">
            <TextField
              fullWidth label="Project Title" value={title} onChange={e => setTitle(e.target.value)} required
              placeholder="e.g. AI-Based Attendance System"
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: '0.75rem' } }}
            />
            <TextField
              fullWidth multiline rows={4} label="Description" value={description} onChange={e => setDescription(e.target.value)} required
              placeholder="Describe your project in detail..."
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: '0.75rem' } }}
            />
          </div>

          <div className="bg-card rounded-xl border border-border p-6">
            <h3 className="font-display font-semibold text-foreground mb-4">Select Guide</h3>
            <FormControl fullWidth required>
              <InputLabel id="guide-select-label">Guide</InputLabel>
              <Select
                labelId="guide-select-label"
                value={guideId}
                label="Guide"
                onChange={(e) => setGuideId(e.target.value)}
                sx={{ borderRadius: '0.75rem' }}
              >
                {guides.map((guide) => (
                  <MenuItem key={guide.id} value={guide.id}>
                    {guide.name} ({guide.email}) - {guide.assignedProjects?.length || 0} projects assigned
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>

          <Button
            type="submit" fullWidth variant="contained" disabled={createMut.isPending}
            endIcon={createMut.isPending ? <CircularProgress size={18} color="inherit" /> : null}
            sx={{ py: 1.5, borderRadius: '0.75rem', textTransform: 'none', fontWeight: 600, bgcolor: 'hsl(217, 91%, 50%)', '&:hover': { bgcolor: 'hsl(217, 91%, 43%)' } }}
          >
            {createMut.isPending ? 'Creating...' : 'Submit Project'}
          </Button>
        </form>
      </motion.div>
    </div>
  );
};

export default CreateProjectPage;
