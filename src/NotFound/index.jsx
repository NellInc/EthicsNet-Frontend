import React from 'react';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div
      style={{
        minHeight: '60vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        gap: '16px',
      }}
    >
      <h1 style={{ fontSize: '30px', fontWeight: 400, margin: 0 }}>
        404 <br /> not found
      </h1>
      <Button variant='outlined' color='primary' component={Link} viewTransition to='/'>
        Return Home
      </Button>
    </div>
  );
}

export default NotFound;
