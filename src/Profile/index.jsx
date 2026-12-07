import React, { useState, useEffect, useContext } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

import { apiFetch } from '../globals';
import { Notification } from '../Store';
import { useStyles } from './style';
import Info from './Info';

function Profile() {
  const { classes } = useStyles();
  const notification = useContext(Notification);

  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(0);
  const setUserData = useState({})[1];
  const [open, setOpen] = useState(false);

  const [values, setValues] = useState({
    name: '',
    last: '',
    email: '',
    country: '',
    earnings: '',
    ethnicity: '',
    state: '',
    age: '',
    political: '',
    religious: '',
    gender: '',
    sexualOrientation: '',
    language: '',
    education: '',
    social: '',
  });

  const handleClose = () => {
    setOpen(false);
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleChange = name => event => {
    setValues(prev => ({ ...prev, [name]: event.target.value }));
  };

  useEffect(() => {
    document.title = 'EthicsNet - Profile';
  }, []);

  useEffect(() => {
    async function getUserData() {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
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

        if (response.status === 200 && data?.user) {
          setUserData(data.user);

          const {
            firstName,
            lastName,
            email,
            country,
            state,
            age,
            political,
            religious,
            gender,
            sexualOrientation,
            language,
            education,
            social,
            earnings,
            ethnicity,
          } = data.user;

          setValues(current => ({
            ...current,
            name: firstName ?? '',
            last: lastName ?? '',
            email: email ?? '',
            country: country ?? '',
            state: state ?? '',
            age: age ?? '',
            political: political ?? '',
            religious: religious ?? '',
            gender: gender ?? '',
            sexualOrientation: sexualOrientation ?? '',
            language: language ?? '',
            education: education ?? '',
            social: social ?? '',
            earnings: earnings ?? '',
            ethnicity: ethnicity ?? '',
          }));
        } else if (response.status === 404) {
          localStorage.removeItem('isLogged');
          localStorage.removeItem('token');
          window.location.reload();
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    getUserData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refresh]);

  const handleSubmit = async e => {
    try {
      e.preventDefault();

      const {
        name,
        last,
        email,
        country,
        state,
        age,
        political,
        religious,
        gender,
        sexualOrientation,
        language,
        education,
        social,
        earnings,
        ethnicity,
      } = values;

      const data = {
        firstName: name,
        lastName: last,
        email,
        country,
        state,
        age,
        political,
        religious,
        gender,
        sexualOrientation,
        language,
        education,
        social,
        earnings,
        ethnicity,
      };

      const token = localStorage.getItem('token');
      const userId = localStorage.getItem('userId');
      const response = await apiFetch(`/api2/user/${encodeURIComponent(userId || '')}`, {
        method: 'PUT',
        mode: 'cors',
        cache: 'no-cache',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (response.status === 200) {
        if (typeof notification === 'function') {
          notification('Profile saved!');
        }
        setRefresh(value => value + 1);
      } else {
        throw new Error(response.statusText || 'Failed to save profile');
      }
    } catch (error) {
      console.error(error);
      if (typeof notification === 'function') {
        notification(
          error.message || 'There was an error saving your profile',
          'Error',
          'danger'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  async function handleDeleteAccount() {
    try {
      const token = localStorage.getItem('token');
      const userId = localStorage.getItem('userId');

      const response = await apiFetch(`/api2/user/${encodeURIComponent(userId || '')}`, {
        method: 'DELETE',
        mode: 'cors',
        cache: 'no-cache',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 200) {
        localStorage.clear();
        window.location.reload();
      } else {
        throw new Error(response.statusText || 'Failed to delete account');
      }
    } catch (error) {
      console.error(error);
      if (typeof notification === 'function') {
        notification(
          error.message || 'There was a problem deleting your account',
          'Error',
          'danger'
        );
      }
    }
  }

  async function requestMyData() {
    try {
      const token = localStorage.getItem('token');
      const response = await apiFetch(`/api2/user/data`, {
        method: 'GET',
        mode: 'cors',
        cache: 'no-cache',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.status !== 200) {
        throw new Error(response.statusText || 'Unable to export user data');
      }
      const data = await response.json();
      if (typeof window !== 'undefined' && typeof URL?.createObjectURL === 'function') {
        const blob = new Blob([JSON.stringify(data, null, 2)], {
          type: 'application/json',
        });
        const downloadUrl = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = downloadUrl;
        anchor.download = 'ethicsnet-user-data.json';
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        URL.revokeObjectURL(downloadUrl);
      }
      if (typeof notification === 'function') {
        notification('Your data export is ready.');
      }
    } catch (error) {
      console.error(error);
      if (typeof notification === 'function') {
        notification('Unable to export your data right now.', 'Error', 'danger');
      }
    }
  }

  if (loading) {
    return (
      <div className={classes.loaderWrapper} role='status' aria-live='polite'>
        <CircularProgress aria-label='Loading profile' />
      </div>
    );
  }

  return (
    <div className={classes.container}>
      <header>
        <h1 className={classes.header}>ETHICS ETH - MY PROFILE</h1>
      </header>

      <div>
        <form onSubmit={handleSubmit}>
          <div>
            <TextField
              id='first-name'
              label='First name'
              autoComplete='given-name'
              className={classes.textField}
              value={values.name}
              onChange={handleChange('name')}
              margin='normal'
              required
            />

            <TextField
              id='last-name'
              label='Last name'
              autoComplete='family-name'
              className={classes.textField}
              value={values.last}
              onChange={handleChange('last')}
              margin='normal'
              required
            />
          </div>

          <div>
            <TextField
              style={{ marginBottom: '20px' }}
              id='email'
              label='Email'
              autoComplete='email'
              className={classes.textField}
              value={values.email}
              onChange={handleChange('email')}
              margin='normal'
              type='email'
              required
            />

            <TextField
              id='age'
              label='Age'
              type='number'
              className={classes.textField}
              value={values.age}
              onChange={handleChange('age')}
              margin='normal'
            />
          </div>

          <div>
            <TextField
              className={classes.textField}
              id='gender'
              type='text'
              label='Gender'
              autoComplete='sex'
              value={values.gender}
              onChange={handleChange('gender')}
              margin='normal'
            />
          </div>

          <Info values={values} handleChange={handleChange} />

          <div className={classes.buttonsWrapper}>
            <Button
              color='primary'
              variant='outlined'
              type='submit'
              style={{ marginRight: '10px' }}
            >
              Save
            </Button>

            <Button
              onClick={requestMyData}
              color='secondary'
              type='button'
              variant='outlined'
              style={{ marginRight: '10px' }}
            >
              Request my data
            </Button>

            <Button
              color='secondary'
              type='button'
              variant='outlined'
              onClick={handleClickOpen}
            >
              Delete My Account
            </Button>
            <Dialog
              open={open}
              onClose={handleClose}
              aria-labelledby='alert-dialog-title'
              aria-describedby='alert-dialog-description'
            >
              <DialogTitle id='alert-dialog-title'>
                Deleting your account cannot be undone
              </DialogTitle>
              <DialogContent>
                <DialogContentText id='alert-dialog-description'>
                  Are you sure you want to permanently delete your account?
                </DialogContentText>
              </DialogContent>
              <DialogActions>
                <Button onClick={handleDeleteAccount} color='primary'>
                  Delete Account
                </Button>
                <Button onClick={handleClose} color='primary' autoFocus>
                  Cancel
                </Button>
              </DialogActions>
            </Dialog>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Profile;
