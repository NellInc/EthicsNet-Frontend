import { useSoftNavigate } from '../hooks/useSoftNavigate';
import React, { useState, useEffect } from 'react';
import Table from './Table';

import { useStyles } from './style';
import { apiFetch } from '../globals';
import { Loader } from '../components';

function isSuccessfulResponse(response) {
  return Boolean(
    response &&
      response.ok !== false &&
      (response.status === undefined || (response.status >= 200 && response.status < 300))
  );
}

function Admin() {
  const { classes } = useStyles();
  const navigate = useSoftNavigate();

  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [values, setValues] = useState({});

  useEffect(() => {
    let active = true;

    async function loadAdminDashboard() {
      const token = localStorage.getItem('token');
      if (!token) {
        if (active) {
          setLoading(false);
          navigate('/');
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
        if (!isSuccessfulResponse(response) || !data?.user?.isAdmin) {
          if (active) {
            setAuthorized(false);
            navigate('/');
          }
          return;
        }

        if (active) {
          setAuthorized(true);
        }

        const statsResponse = await apiFetch(`/api2/admin/stats`, {
          method: 'GET',
          mode: 'cors',
          cache: 'no-cache',
          credentials: 'same-origin',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        const statsData = await statsResponse.json();
        if (active && isSuccessfulResponse(statsResponse) && statsData) {
          setValues(statsData);
        }
      } catch (error) {
        console.error(error);
        if (active) {
          setAuthorized(false);
          navigate('/');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadAdminDashboard();
    return () => {
      active = false;
    };
  }, [navigate]);

  if (loading) {
    return <Loader />;
  }

  if (!authorized) {
    return null;
  }

  return (
    <div className={classes.admin}>
      <h1>General info</h1>
      <Table
        numUsers={values.numUsers}
        numTexts={values.numTexts}
        numImages={values.numImages}
        numVideos={values.numVideos}
      />
    </div>
  );
}

export default Admin;
