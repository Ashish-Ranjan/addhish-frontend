import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAppSelector } from '../../store';
import { selectIsAuthenticated, selectCurrentUser } from '../../store';
import { UserRole } from '../../generated/graphql';
import LoadingSpinner from '../common/LoadingSpinner';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireRoles?: UserRole[];
  fallbackPath?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireAuth = true,
  requireRoles = [],
  fallbackPath = '/login'
}) => {
  const location = useLocation();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const currentUser = useAppSelector(selectCurrentUser);
  const userLoading = useAppSelector(state => state.user.isLoading);

  // Show loading spinner while checking authentication
  if (userLoading) {
    return <LoadingSpinner />;
  }

  // Check if authentication is required and user is not authenticated
  if (requireAuth && !isAuthenticated) {
    return <Navigate to={fallbackPath} state={{ from: location }} replace />;
  }

  // Check if user has required roles
  if (requireRoles.length > 0 && currentUser) {
    const userRole = currentUser.role;
    if (!userRole) {
      return <Navigate to="/unauthorized" replace />;
    }
    
    const hasRequiredRole = requireRoles.some(role => {
      // Role hierarchy: ADMIN > SELLER > BUYER
      if (role === UserRole.BUYER) {
        return [UserRole.BUYER, UserRole.SELLER, UserRole.ADMIN].includes(userRole);
      }
      if (role === UserRole.SELLER) {
        return [UserRole.SELLER, UserRole.ADMIN].includes(userRole);
      }
      if (role === UserRole.ADMIN) {
        return userRole === UserRole.ADMIN;
      }
      return false;
    });

    if (!hasRequiredRole) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return <>{children}</>;
};

export default ProtectedRoute;