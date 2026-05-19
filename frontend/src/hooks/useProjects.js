import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiService } from '@/services/api';

export const useProjects = () => {
  return useQuery({ queryKey: ['projects'], queryFn: apiService.getProjects });
};

export const useMyProjects = () => {
  return useQuery({ queryKey: ['my-projects'], queryFn: apiService.getMyProjects });
};

export const useProject = (id) => {
  return useQuery({ queryKey: ['project', id], queryFn: () => apiService.getProjectById(id), enabled: !!id });
};

export const useGuideProjects = () => {
  return useQuery({ queryKey: ['guide-projects'], queryFn: apiService.getGuideProjects });
};

export const useHodProjects = () => {
  return useQuery({ queryKey: ['hod-projects'], queryFn: apiService.getHodProjects });
};

export const useCreateProject = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => apiService.createProject(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['projects'] });
      qc.invalidateQueries({ queryKey: ['my-projects'] });
    },
  });
};

export const useUpdateProject = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => apiService.updateProject(id, data),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ['projects'] });
      qc.invalidateQueries({ queryKey: ['my-projects'] });
      qc.invalidateQueries({ queryKey: ['project', id] });
    },
  });
};

export const useSubmitProject = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => apiService.submitProject(id),
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: ['projects'] });
      qc.invalidateQueries({ queryKey: ['my-projects'] });
      qc.invalidateQueries({ queryKey: ['project', id] });
    },
  });
};

export const useDeleteProject = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => apiService.deleteProject(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['projects'] });
      qc.invalidateQueries({ queryKey: ['my-projects'] });
    },
  });
};

export const useApproveProject = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, remarks, role }) =>
      apiService.approveProject(id, remarks, role),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ['projects'] });
      qc.invalidateQueries({ queryKey: ['project', id] });
      qc.invalidateQueries({ queryKey: ['approvals', id] });
    },
  });
};

export const useRejectProject = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, remarks, role }) =>
      apiService.rejectProject(id, remarks, role),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ['projects'] });
      qc.invalidateQueries({ queryKey: ['project', id] });
      qc.invalidateQueries({ queryKey: ['approvals', id] });
    },
  });
};

export const useProjectApprovals = (id) => {
  return useQuery({ queryKey: ['approvals', id], queryFn: () => apiService.getProjectApprovals(id), enabled: !!id });
};

// Project Members Hooks
export const useProjectMembers = (projectId) => {
  return useQuery({ queryKey: ['members', projectId], queryFn: () => apiService.getProjectMembers(projectId), enabled: !!projectId });
};

export const useUnassignedStudents = () => {
  return useQuery({ queryKey: ['unassigned-students'], queryFn: apiService.getUnassignedStudents });
};

export const useAddProjectMember = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ projectId, studentId }) => apiService.addProjectMember(projectId, studentId),
    onSuccess: (_, { projectId }) => {
      qc.invalidateQueries({ queryKey: ['members', projectId] });
      qc.invalidateQueries({ queryKey: ['my-projects'] });
      qc.invalidateQueries({ queryKey: ['project', projectId] });
      qc.invalidateQueries({ queryKey: ['unassigned-students'] });
    },
  });
};

export const useRemoveProjectMember = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ projectId, studentId }) => apiService.removeProjectMember(projectId, studentId),
    onSuccess: (_, { projectId }) => {
      qc.invalidateQueries({ queryKey: ['members', projectId] });
      qc.invalidateQueries({ queryKey: ['my-projects'] });
      qc.invalidateQueries({ queryKey: ['project', projectId] });
      qc.invalidateQueries({ queryKey: ['unassigned-students'] });
    },
  });
};
