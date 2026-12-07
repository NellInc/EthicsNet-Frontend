import React from 'react';
import { Link } from 'react-router-dom';
import { useStyles } from './style';

function Footer() {
  const { classes } = useStyles();
  return (
    <footer className={classes.footer}>
      <nav aria-label='Footer navigation' className={classes.nav}>
        <Link viewTransition className={classes.link} to='/privacy-policy'>
          Privacy Policy
        </Link>
        <span aria-hidden='true'> - </span>
        <Link viewTransition className={classes.link} to='/terms-and-conditions'>
          Terms and Conditions
        </Link>
        <span aria-hidden='true'> - </span>
        <Link viewTransition className={classes.link} to='/eula'>
          EULA
        </Link>
        <span aria-hidden='true'> - </span>
        <Link viewTransition className={classes.link} to='/about'>
          About
        </Link>
      </nav>
      <p className={classes.p}>EthicsNet - 2019 developed by Emerson Lopes</p>
      <p className={classes.p}>
        Copyright © 2019, EthicsNet Inc, (11412076), All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
