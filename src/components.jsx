import React from 'react';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import { makeStyles } from 'tss-react/mui';
import CircularProgress from '@mui/material/CircularProgress';

const useStyles = makeStyles()(() => ({
  button: {
    marginRight: '10px',
  },
  loaderWrapper: {
    height: '50vh',
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
}));

export function LinkBtn(props) {
  const { classes } = useStyles();
  return (
    <Button
      className={classes.button}
      variant={props.variant}
      color={props.color}
      component={Link}
      viewTransition
      to={props.to}
    >
      {props.name}
    </Button>
  );
}

export function Loader() {
  const { classes } = useStyles();
  return (
    <div className={classes.loaderWrapper} role='status' aria-live='polite'>
      <CircularProgress aria-label='Loading' />
    </div>
  );
}
