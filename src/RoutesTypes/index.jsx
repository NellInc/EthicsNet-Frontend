import React from 'react';
import { Navigate } from 'react-router-dom';

import { apiFetch } from '../globals';
import { Loader } from '../components';
import { setPageMetadata, DEFAULT_PUBLIC_ROBOTS } from '../utils/seo';

function useRouteMetadata({ title, description, robots }) {
  if (title && typeof document !== 'undefined') {
    document.title = title;
  }
  React.useEffect(() => {
    setPageMetadata({ title, description, robots });
  }, [title, description, robots]);
}

function isSuccessfulResponse(response) {
  return Boolean(
    response &&
      response.ok !== false &&
      (response.status === undefined || (response.status >= 200 && response.status < 300))
  );
}

export const PublicRoute = ({
  title,
  description,
  robots = DEFAULT_PUBLIC_ROBOTS,
  restricted,
  children,
}) => {
  useRouteMetadata({ title, description, robots });

  if (localStorage.getItem('isLogged') === 'true' && restricted) {
    return <Navigate to='/' replace />;
  }

  return children;
};

export const PublicRouteRedirectHowtoUse = ({
  title,
  description,
  robots = DEFAULT_PUBLIC_ROBOTS,
  restricted,
  children,
}) => {
  useRouteMetadata({ title, description, robots });

  if (localStorage.getItem('isLogged') === 'true' && restricted) {
    return <Navigate to='/how-to-use' replace />;
  }

  return children;
};

export const PrivateRoute = ({ title, description, children }) => {
  useRouteMetadata({ title, description, robots: 'noindex, nofollow' });

  if (localStorage.getItem('isLogged') !== 'true') {
    return <Navigate to='/login' replace />;
  }

  return children;
};

export const AdminRoutes = ({ title, description, children }) => {
  useRouteMetadata({ title, description, robots: 'noindex, nofollow' });

  // Fail closed: default to non-admin until verified by the backend
  const [isAdmin, setIsAdmin] = React.useState(false);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let active = true;

    async function getUserData() {
      const token = localStorage.getItem('token');
      if (localStorage.getItem('isLogged') !== 'true' || !token) {
        if (active) {
          setIsAdmin(false);
          setLoading(false);
        }
        return;
      }

      try {
        const response = await apiFetch(`/api2/user`, {
          method: 'GET',
          mode: 'cors',
          cache: 'no-cache',
          credentials: 'same-origin',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();
        if (active) {
          setIsAdmin(Boolean(isSuccessfulResponse(response) && data?.user?.isAdmin));
        }
      } catch (error) {
        console.error(error);
        if (active) {
          setIsAdmin(false);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    getUserData();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (!isAdmin) {
    return <Navigate to='/' replace />;
  }

  return children;
};
