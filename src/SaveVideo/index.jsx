import { useSoftNavigate } from '../hooks/useSoftNavigate';
import React, { useState, useEffect, useContext } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

import { VideoInfoContext, Notification } from '../Store';
import { useStyles } from './style';
import { apiFetch } from '../globals';
import { Loader } from '../components';
import RangeSlider from '../Slider';
import { buildYouTubeEmbedUrl } from '../utils/security';

function SaveVideo() {
  const { classes } = useStyles();
  const navigate = useSoftNavigate();
  const notification = useContext(Notification);
  const [loading, setLoading] = useState(true);
  const [videoUrl, setVideoUrl] = useState('');
  const [values, setValues] = useState({
    title: '',
    description: '',
    start: '00:00',
    end: '00:30',
    category: 'morally preferable',
  });

  const [contentAction, setContentAction] = useState(50);
  const [toneForm, setToneForm] = useState(50);

  const [, setVideoInfo] = useContext(VideoInfoContext);

  const handleChange = name => event => {
    setValues(prev => ({ ...prev, [name]: event.target.value }));
  };

  useEffect(() => {
    let active = true;

    async function fetchData() {
      try {
        const { token } = localStorage;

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

        if (active && response.status === 200) {
          const embedUrl = buildYouTubeEmbedUrl(data?.user?.cachedVideo);
          setVideoUrl(embedUrl || '');
        }
      } catch (error) {
        console.error('there was an error -> ', error);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchData();
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setVideoInfo({ ...values, videoUrl });
    setLoading(true);
    const { title, description, category, start, end } = values;
    const { token, userId } = localStorage;

    const data = {
      category,
      title,
      description,
      videoUrl,
      contentAction,
      toneForm,
      videoStart: start,
      videoEnd: end,
      authorId: userId,
    };

    try {
      const response = await apiFetch(`/api/video`, {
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

      const json = await response.json();
      const createdId = json?.videoCreated?._id;

      if (response.status === 200 && createdId) {
        localStorage.setItem('selectVideoId', createdId);
        navigate('/save-video-action');
      } else if (typeof notification === 'function') {
        notification(
          json?.error || 'There was a problem saving the video',
          'Error',
          'danger'
        );
      }
    } catch (error) {
      console.error(error);
      if (typeof notification === 'function') {
        notification(
          error.message || 'There was an error connecting to the server',
          'Error',
          'danger'
        );
      }
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <div className={classes.root}>
      <h1 className={classes.title}>Save video</h1>

      {videoUrl && (
        <iframe
          title='Cached video to annotate'
          src={videoUrl}
          frameBorder='0'
          width='100%'
          height='500px'
          allowFullScreen
        ></iframe>
      )}

      <form
        className={classes.container}
        onSubmit={handleSubmit}
        autoComplete='off'
      >
        <TextField
          id='standard-name'
          label='Video title'
          className={classes.textField}
          value={values.title}
          onChange={handleChange('title')}
          margin='normal'
          required
        />

        <TextField
          id='video-start'
          label='Video start'
          type='time'
          value={values.start}
          onChange={handleChange('start')}
          className={classes.time}
          required
        />

        <TextField
          id='video-end'
          label='Video end'
          type='time'
          value={values.end}
          onChange={handleChange('end')}
          className={classes.time}
          required
        />

        <TextField
          id='standard-multiline-static'
          label='Video description'
          multiline
          rows={4}
          value={values.description}
          className={classes.textField}
          onChange={handleChange('description')}
          margin='normal'
          required
        />

        <RangeSlider
          range={contentAction}
          setValue={setContentAction}
          name='Content/Action'
        />

        <RangeSlider range={toneForm} setValue={setToneForm} name='Tone/Form' />

        <Button
          type='submit'
          color='primary'
          variant='outlined'
          className={classes.button}
        >
          Save Video
        </Button>
      </form>
    </div>
  );
}

export default SaveVideo;
