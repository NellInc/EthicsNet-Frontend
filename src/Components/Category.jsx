import React from 'react';
import LinearProgress from '@mui/material/LinearProgress';
import SentimentVeryDissatisfiedIcon from '@mui/icons-material/SentimentVeryDissatisfied';
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied';
import SentimentSatisfiedIcon from '@mui/icons-material/SentimentSatisfied';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';
import SentimentVerySatisfiedIcon from '@mui/icons-material/SentimentVerySatisfied';

import { useStyles } from './style';

export function Category({ categoryRangeContentAction, title }) {
  const { classes } = useStyles();
  const numericValue = Math.min(
    100,
    Math.max(0, Number(categoryRangeContentAction) || 0)
  );

  return (
    <>
      <p>{title}</p>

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

      <LinearProgress
        className={classes.bar}
        variant='determinate'
        color='primary'
        aria-label={title || 'Category rating'}
        value={numericValue}
      />
    </>
  );
}

export default Category;
