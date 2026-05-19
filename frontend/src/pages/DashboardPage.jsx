import { useAuth } from '@/context/AuthContext';
import StudentDashboard from '@/components/dashboards/StudentDashboard';
import GuideDashboard from '@/components/dashboards/GuideDashboard';
import HodDashboard from '@/components/dashboards/HodDashboard';

const DashboardPage = () => {
  const { user } = useAuth();

  if (user?.role === 'GUIDE') return <GuideDashboard />;
  if (user?.role === 'HOD') return <HodDashboard />;
  return <StudentDashboard />;
};

export default DashboardPage;
