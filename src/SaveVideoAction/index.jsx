import { useSoftNavigate } from '../hooks/useSoftNavigate';
// This component is a placeholder for the chrome extension to
// take a screenshot of the youtube video

import React, { useState, useEffect, useContext, useRef } from 'react';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { VideoInfoContext } from '../Store';
import { useStyles } from './style';
import { Loader } from '../components';
import { buildYouTubeEmbedUrl } from '../utils/security';

function SaveVideoAction() {
  const { classes } = useStyles();
  const navigate = useSoftNavigate();
  const [loading, setLoading] = useState(true);
  const [videoInfo] = useContext(VideoInfoContext);
  const [timedVideo, setTimedVideo] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    setLoading(false);
    if (!videoInfo || !videoInfo.videoUrl) {
      setTimedVideo('');
      return;
    }

    const embedUrl = buildYouTubeEmbedUrl(videoInfo.videoUrl, {
      start: videoInfo.start,
      end: videoInfo.end,
      autoplay: false,
    });
    setTimedVideo(embedUrl || '');
  }, [videoInfo]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  function handleSelectPersonClick() {
    setLoading(true);
    timerRef.current = setTimeout(() => {
      navigate('/select-person-action');
    }, 3000);
  }

  if (loading) {
    return <Loader />;
  }

  if (videoInfo?.videoUrl && timedVideo) {
    return (
      <div className={classes.root}>
        <Typography component='h1' variant='h4' className={classes.title}>
          Save video
        </Typography>

        <iframe
          title={videoInfo.title ? `Video clip: ${videoInfo.title}` : 'Video clip to annotate'}
          src={timedVideo}
          frameBorder='0'
          width='100%'
          height='500px'
          allowFullScreen
        ></iframe>

        <hr className={classes.hr} />

        <div>
          <Typography variant='body1' gutterBottom>
            Play the video then pause when you want to save the person who's
            doing the action
          </Typography>
          <Typography variant='body1' gutterBottom>
            When you see the person clearly, hit the 'Select person' button.
          </Typography>
        </div>

        <Button
          onClick={handleSelectPersonClick}
          data-extension-person
          color='primary'
          variant='outlined'
        >
          Select person
        </Button>
      </div>
    );
  }

  return (
    <div>
      <p>ops... there was an error processing your request</p>
    </div>
  );
}

export default SaveVideoAction;
