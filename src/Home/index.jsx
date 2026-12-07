import React, { useEffect } from 'react';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

import { useStyles } from './style';

function Home() {
  const { classes } = useStyles();

  useEffect(() => {
    document.title = 'EthicsNet - Home';
  }, []);

  const buttonSpacing = { marginRight: '10px', marginBottom: '10px' };

  return (
    <div className={classes.root}>
      <Typography className={classes.title} component='h1' variant='h5' gutterBottom>
        EthicsNet
      </Typography>
      <Typography variant='body1' gutterBottom>
        Welcome to EthicsNet, now you can start to anotate things on the web.
      </Typography>
      <Button
        color='primary'
        variant='outlined'
        style={buttonSpacing}
        component={Link}
        viewTransition
        to='/profile/annotations'
      >
        Texts
      </Button>
      <Button
        color='primary'
        variant='outlined'
        style={buttonSpacing}
        component={Link}
        viewTransition
        to='/user/images'
      >
        Images
      </Button>

      <Button
        color='primary'
        variant='outlined'
        style={buttonSpacing}
        component={Link}
        viewTransition
        to='/user/videos'
      >
        Videos
      </Button>
      <Button
        color='primary'
        variant='outlined'
        style={buttonSpacing}
        component={Link}
        viewTransition
        to='/annotations/new'
      >
        Insert new text annotation
      </Button>
      <Button
        color='primary'
        variant='outlined'
        style={buttonSpacing}
        component={Link}
        viewTransition
        to='/save-upload-image'
      >
        Upload image annotation
      </Button>
      <Button
        color='primary'
        variant='outlined'
        style={buttonSpacing}
        component={Link}
        viewTransition
        to='/profile'
      >
        Profile
      </Button>

      <Button
        color='primary'
        variant='outlined'
        style={buttonSpacing}
        component={Link}
        viewTransition
        to='/how-to-use'
      >
        How to use it
      </Button>
    </div>
  );
}

export default Home;
