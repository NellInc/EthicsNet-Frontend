import React from 'react';

import { useStyles } from './style';

export default function Steps(props) {
  const { classes } = useStyles();

  const { img, alt = 'EthicsNet tutorial step screenshot', children } = props;
  return (
    <div className={classes.stepsComponent}>
      {children}
      <img className={classes.stepsImage} src={img} alt={alt} />
    </div>
  );
}
