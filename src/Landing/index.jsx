import React from 'react';
import Typography from '@mui/material/Typography';

import { useStyles } from './style';

function Landing() {
  const { classes } = useStyles();

  return (
    <div className={classes.root}>
      <Typography variant='h4' gutterBottom>
        About Us
      </Typography>

      <Typography variant='body1' gutterBottom>
        EthicsNet began by asking whether everyday examples of kindness and
        cooperation could help machines learn social norms. This interface was
        designed to let people annotate text, images and video with the cultural
        context behind their choices.
      </Typography>

      <Typography variant='body1' gutterBottom>
        EthicsNet has retired the original dataset programme. Read about{' '}
        <a href='https://ethicsnet.org/datasets/'>the dataset era</a> or browse{' '}
        <a href='https://ethicsnet.org/projects/'>current EthicsNet projects</a>.
      </Typography>
    </div>
  );
}

export default Landing;
