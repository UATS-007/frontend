import { Navigate, Outlet } from 'react-router-dom';
import { PATH_LOGIN } from '@/constants/routes';
import { useAuth } from '@/hooks/useAuth';

export function RequireAuth() {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to={PATH_LOGIN} replace />;
  }

  return <Outlet />;
}
