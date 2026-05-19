import { useQuery } from '@tanstack/react-query';
import { apiService } from '@/services/api';
import { useAuth } from '@/context/AuthContext';

export const useDashboard = () => {
  const { user } = useAuth();
  
  return useQuery({
    queryKey: ['dashboard', user?.role],
    queryFn: () => {
      if (user?.role === 'STUDENT') return apiService.getStudentDashboard();
      if (user?.role === 'GUIDE') return apiService.getGuideDashboard();
      if (user?.role === 'HOD') return apiService.getHodDashboard();
      throw new Error('Invalid role');
    },
    enabled: !!user?.role,
  });
};
