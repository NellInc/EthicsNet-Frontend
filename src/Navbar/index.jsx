import { useSoftNavigate } from '../hooks/useSoftNavigate';
import React, { useEffect, useContext, useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

import { Loading } from '../Store';
import { apiFetch } from '../globals';
import { useStyles } from './style';

function Navbar() {
  const { classes } = useStyles();
  const navigate = useSoftNavigate();

  const [isAdmin, setAdmin] = useState(false);
  const setLoading = useContext(Loading)[1];
  const isLogged = localStorage.getItem('isLogged') === 'true';

  useEffect(() => {
    let active = true;

    async function getUserData() {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          if (active) setAdmin(false);
          return;
        }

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
        const isSuccess =
          response &&
          response.ok !== false &&
          (response.status === undefined || (response.status >= 200 && response.status < 300));
        if (active) {
          setAdmin(Boolean(isSuccess && data?.user?.isAdmin));
        }
      } catch {
        if (active) setAdmin(false);
      } finally {
        if (active) setLoading(false);
      }
    }

    if (isLogged) {
      getUserData();
    } else {
      setLoading(false);
    }

    return () => {
      active = false;
    };
  }, [isLogged, setLoading]);

  const handleLogout = () => {
    navigate('/logged-out');
  };

  return (
    <header className={classes.root}>
      <AppBar position='static'>
        <Toolbar component='nav' aria-label='Primary navigation'>
          <Link viewTransition className={classes.title} to='/'>
            Home
          </Link>

          {isAdmin && isLogged && (
            <Button color='inherit' component={Link} viewTransition to='/admin'>
              Admin
            </Button>
          )}

          {isLogged ? (
            <>
              <Button color='inherit' component={Link} viewTransition to='/profile'>
                Profile
              </Button>
              <Button
                color='inherit'
                component={Link}
                viewTransition
                to='/profile/annotations'
              >
                Text annotations
              </Button>
              <Button color='inherit' onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button color='inherit' component={Link} viewTransition to='/login'>
                Log in
              </Button>

              <Button color='inherit' component={Link} viewTransition to='/register'>
                Register
              </Button>
            </>
          )}

          <Button color='inherit' component={Link} viewTransition to='/about'>
            About
          </Button>
        </Toolbar>
      </AppBar>
    </header>
  );
}

export default Navbar;
