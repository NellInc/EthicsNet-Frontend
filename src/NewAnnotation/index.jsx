import { useSoftNavigate } from '../hooks/useSoftNavigate';
import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { apiFetch } from '../globals';
import { Loader } from '../components';
import { Notification } from '../Store';
import { useStyles } from './style';
import RangeSlider from '../Slider';

function NewAnotation() {
  const { classes } = useStyles();
  const navigate = useSoftNavigate();

  const [loading, setLoading] = useState(false);
  const [anotation, setAnotation] = useState('');

  const notification = useContext(Notification);

  const [contentAction, setContentAction] = useState(50);
  const [toneForm, setToneForm] = useState(50);

  const handleChange = e => {
    setAnotation(e.target.value);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);

    const { token, userId } = localStorage;

    const data = {
      categoryRangeContentAction: contentAction,
      categoryRangeToneForm: toneForm,
      content: anotation,
      authorId: userId,
    };

    try {
      const response = await apiFetch(`/api2/text`, {
        method: 'POST',
        mode: 'cors',
        cache: 'no-cache',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        redirect: 'follow',
        referrer: 'no-referrer',
        body: JSON.stringify(data),
      });

      if (response.status === 200) {
        notification('annotation created!');
        navigate('/profile/annotations');
      } else {
        notification('There was a problem creating the annotation', 'Error', 'danger');
      }
    } catch (error) {
      console.error('there was an error ->', error);
      notification(error.message || 'There was an error connecting to the server', 'Error', 'danger');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className={classes.root}>
      <Typography component='h1' variant='h6' gutterBottom>
        Create a new annotation
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          id='standard-name'
          label='Annotation'
          className={classes.textField}
          value={anotation}
          onChange={handleChange}
          margin='normal'
          required
          multiline
          rows={5}
        />

        <RangeSlider
          range={contentAction}
          setValue={setContentAction}
          name='Content/Action'
        />

        <RangeSlider range={toneForm} setValue={setToneForm} name='Tone/Form' />

        <Button
          color='primary'
          variant='outlined'
          style={{ marginRight: '10px' }}
          type='submit'
        >
          Save
        </Button>
        <Button
          color='secondary'
          variant='outlined'
          component={Link}
          viewTransition
          to='/'
        >
          Cancel
        </Button>
      </form>
    </div>
  );
}

export default NewAnotation;
