import { useSoftNavigate } from '../hooks/useSoftNavigate';
import React, { useState, useEffect, useContext } from 'react';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

import Pagination from '../Components/Pagination';
import API from '../globals';
import { Notification } from '../Store';
import { useStyles } from './style';
import Annotation from './Annotation';

function Anotations() {
  const { classes } = useStyles();
  const navigate = useSoftNavigate();
  const [anotations, setAnotations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [idToDelete, setIdToDelete] = useState('');

  const notification = useContext(Notification);

  const [page, setPage] = useState(1);
  const [count, setCount] = useState(0);

  function filterAnotations(idRemoved) {
    setAnotations(prev => prev.filter(el => el._id !== idRemoved));
  }

  function handleClose() {
    setOpen(false);
  }

  useEffect(() => {
    document.title = 'EthicsNet - Annotations';
    async function getUserData() {
      try {
        const { data } = await API.get(`/api2/text/page/${page}`);
        setAnotations(Array.isArray(data?.anotations) ? data.anotations : []);
        setCount(Number(data?.count) || 0);
      } catch (error) {
        notification(error.message, 'Error', 'danger');
      } finally {
        setLoading(false);
      }
    }
    getUserData();
  }, [page, notification]);

  const handleAnotationClick = (id, type) => {
    if (type === 'edit') {
      navigate(`/profile/annotations/edit/${encodeURIComponent(id)}`);
    } else if (type === 'delete') {
      setIdToDelete(id);
      setOpen(true);
    }
  };

  async function editAnnotation(id, values) {
    setLoading(true);
    try {
      await API.put(`/api2/text/${encodeURIComponent(id)}`, values);
      const { data } = await API.get(`/api2/text/page/${page}`);
      setAnotations(Array.isArray(data?.anotations) ? data.anotations : []);
      setCount(Number(data?.count) || 0);
    } catch (error) {
      notification(error.message, 'Error', 'danger');
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className={classes.loaderWrapper} role='status' aria-live='polite'>
        <CircularProgress aria-label='Loading annotations' />
      </div>
    );
  }

  if (!anotations.length) {
    return (
      <div>
        <div style={{ textAlign: 'center', marginBottom: '12px' }}>
          you haven't annotated any text yet...
        </div>
        <Button
          color='secondary'
          variant='outlined'
          onClick={() => navigate('/how-to-use')}
        >
          How to use
        </Button>
      </div>
    );
  }

  return (
    <div>
      <h1 className={classes.title}>Annotations</h1>
      <div>
        {anotations.map(el => (
          <Annotation
            handleClose={handleClose}
            filterAnotations={filterAnotations}
            idToDelete={idToDelete}
            el={el}
            handleAnotationClick={handleAnotationClick}
            open={open}
            key={el._id}
            editAnnotation={editAnnotation}
          />
        ))}
      </div>

      <Pagination
        setPage={setPage}
        setLoading={setLoading}
        count={count}
        page={page}
      />
    </div>
  );
}

export default Anotations;
