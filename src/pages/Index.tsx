import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export default function Index() {
  const { user } = useAuth();
  if (user) return <Navigate to={`/${user.role}`} replace />;
  return <Navigate to="/public" replace />;
}
