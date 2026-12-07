import { useSoftNavigate } from '../hooks/useSoftNavigate';
import React, { useState, useEffect, useContext } from 'react';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { useStyles } from './style';
import { apiFetch } from '../globals';
import { Loader } from '../components';
import { Notification } from '../Store';
import RangeSlider from '../Slider';
import UploadImage from './UploadImage';

function SaveImageUpload() {
  const { classes } = useStyles();
  const navigate = useSoftNavigate();

  const [loading, setLoading] = useState(true);
  const notification = useContext(Notification);

  const [contentAction, setContentAction] = useState(50);
  const [toneForm, setToneForm] = useState(50);

  const [values, setValues] = useState({
    title: '',
    description: '',
    category: '',
  });

  const [base64, setBase64] = useState('');

  const handleChange = name => event => {
    setValues(prev => ({ ...prev, [name]: event.target.value }));
  };

  function getImage(nextBase64) {
    setBase64(nextBase64);
  }

  useEffect(() => {
    setLoading(false);
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!base64) {
      notification('Please upload an image before saving.', 'Validation error', 'danger');
      return;
    }
    setLoading(true);
    const { title, description, category } = values;
    const { token, userId, imageFont } = localStorage;

    const data = {
      title,
      description,
      category,
      contentAction,
      toneForm,
      image: base64,
      imageFont,
      authorId: userId,
    };

    try {
      const response = await apiFetch(`/api/image`, {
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
        notification('Image saved');
        navigate('/user/images');
      } else {
        notification('there was a problem saving the image', 'Error', 'danger');
      }
    } catch (error) {
      console.error(error);
      notification(error.message || 'There was an error connecting to the server', 'Error', 'danger');
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <div className={classes.root}>
      <Typography className={classes.typography} component='h1' variant='h5' gutterBottom>
        Upload Image
      </Typography>
      <div className={classes.imgWrapper}>
        <UploadImage getImage={getImage} />
      </div>
      <form
        onSubmit={handleSubmit}
        className={classes.container}
        noValidate
        autoComplete='off'
      >
        <TextField
          id='title'
          label='Title'
          className={classes.textField}
          value={values.title}
          onChange={handleChange('title')}
          margin='normal'
        />
        <TextField
          id='description'
          label='Description'
          multiline
          rows={4}
          className={classes.textField}
          value={values.description}
          onChange={handleChange('description')}
          margin='normal'
        />

        <RangeSlider
          range={contentAction}
          setValue={setContentAction}
          name='Content/Action'
        />

        <RangeSlider range={toneForm} setValue={setToneForm} name='Tone/Form' />

        <Button className={classes.submit} type='submit' variant='outlined'>
          Save
        </Button>
      </form>
    </div>
  );
}

export default SaveImageUpload;
