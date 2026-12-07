import React from 'react';
import { makeStyles } from 'tss-react/mui';
import Paper from '@mui/material/Paper';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';

import SentimentVeryDissatisfiedIcon from '@mui/icons-material/SentimentVeryDissatisfied';
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied';
import SentimentSatisfiedIcon from '@mui/icons-material/SentimentSatisfied';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';
import SentimentVerySatisfiedIcon from '@mui/icons-material/SentimentVerySatisfied';

const useStyles = makeStyles()(() => ({
  root: {
    width: '100%',
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px 0',
    marginBottom: 20,
  },
  wrapper: {
    width: '92%',
  },
  rangeMargin: {
    display: 'flex',
    alignItems: 'center',
    flexGrow: 1,
    flexBasis: 0,
    minWidth: '56px',
    textAlign: 'center',
    justifyContent: 'center',
  },
  marksWrapper: {
    display: 'flex',
    justifyContent: 'center',
  },
  marks: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '4px',
    width: '100%',
  },
  rangeWidth: {
    display: 'flex',
    justifyContent: 'center',
  },
  slider: {
    width: '100%',
    maxWidth: '625px',
    marginTop: 10,
  },
  hr: {
    backgroundColor: '#aaa',
    margin: '10px 0 20px 0',
  },
  iconWrapper: {
    display: 'flex',
    alignItems: 'center',
    textAlign: 'center',
    justifyContent: 'center',
    flexDirection: 'column-reverse',
  },
}));

export default function CustomizedSlider({ range, setValue, name }) {
  const { classes } = useStyles();
  const handleChange = (e, newValue) => {
    setValue(newValue);
  };
  const numericRange = typeof range === 'number' && Number.isFinite(range) ? range : 50;

  return (
    <Paper className={classes.root}>
      <div className={classes.wrapper}>
        <Typography gutterBottom>{name}</Typography>

        <hr className={classes.hr} />

        <div className={classes.marksWrapper}>
          <div className={classes.marks}>
            <span className={classes.rangeMargin}>
              <div className={classes.iconWrapper}>
                <span>Very dispreferable</span>
                <SentimentVeryDissatisfiedIcon aria-hidden='true' />
              </div>
            </span>
            <span className={classes.rangeMargin}>
              <div className={classes.iconWrapper}>
                <span>Not ok</span>
                <SentimentDissatisfiedIcon aria-hidden='true' />
              </div>
            </span>
            <span className={classes.rangeMargin}>
              <div className={classes.iconWrapper}>
                <span>Neutral</span>
                <SentimentSatisfiedIcon aria-hidden='true' />
              </div>
            </span>
            <span className={classes.rangeMargin}>
              <div className={classes.iconWrapper}>
                <span>Ok</span>
                <SentimentSatisfiedAltIcon aria-hidden='true' />
              </div>
            </span>
            <span className={classes.rangeMargin}>
              <div className={classes.iconWrapper}>
                <span>Very preferable</span>
                <SentimentVerySatisfiedIcon aria-hidden='true' />
              </div>
            </span>
          </div>
        </div>

        <div className={classes.rangeWidth}>
          <Slider
            className={classes.slider}
            aria-label={name || 'Rating'}
            value={numericRange}
            onChange={handleChange}
          />
        </div>
      </div>
    </Paper>
  );
}
