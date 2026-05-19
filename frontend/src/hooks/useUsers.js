import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiService } from '@/services/api';



export const useUnassignedStudents = () => {
  return useQuery({ queryKey: ['unassigned-students'], queryFn: apiService.getUnassignedStudents });
};

export const useGuidesWithProjects = () => {
  return useQuery({ queryKey: ['guides-projects'], queryFn: apiService.getAllGuidesWithProjects });
};

export const useUser = (id) => {
  return useQuery({ queryKey: ['user', id], queryFn: () => apiService.getUserById(id), enabled: !!id });
};

export const useUpdateUserStatus = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }) => apiService.updateUserStatus(id, status),
    onSuccess: (_, { id }) => {
      qc.invalidateQueries({ queryKey: ['users'] });
      qc.invalidateQueries({ queryKey: ['user', id] });
    },
  });
};

export const useCreateUser = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => apiService.createUser(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['users'] }),
  });
};
