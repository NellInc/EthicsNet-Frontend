import React, { Fragment } from 'react';
import PropTypes from 'prop-types';
import Button from '@mui/material/Button';

import { makeStyles } from 'tss-react/mui';

export const useStyles = makeStyles()(() => ({
  pagination: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    alignItems: 'center',
    justifyContent: 'center',
  },
}));

function Pagination({ setPage, setLoading, page, count }) {
  const { classes } = useStyles();
  const numPages = Math.max(1, Math.ceil((Number(count) || 0) / 5));

  function handleNextPage() {
    if (page < numPages) {
      setPage(page + 1);
      setLoading(true);
    }
  }

  function handlePreviousPage() {
    if (page > 1) {
      setPage(page - 1);
      setLoading(true);
    }
  }

  function handleLastPage() {
    if (page !== numPages) {
      setPage(numPages);
      setLoading(true);
    }
  }

  function handleFirstPage() {
    if (page !== 1) {
      setPage(1);
      setLoading(true);
    }
  }

  return (
    <nav className={classes.pagination} aria-label='Pagination'>
      {page > 1 && (
        <Fragment>
          <Button
            color='primary'
            variant='outlined'
            onClick={handleFirstPage}
          >
            First Page
          </Button>

          <Button
            color='primary'
            variant='outlined'
            onClick={handlePreviousPage}
          >
            Previous Page
          </Button>
        </Fragment>
      )}

      <span aria-live='polite'>
        {page} of {numPages}
      </span>

      {page < numPages && (
        <Fragment>
          <Button
            color='primary'
            variant='outlined'
            onClick={handleNextPage}
          >
            Next Page
          </Button>
          <Button
            color='primary'
            variant='outlined'
            onClick={handleLastPage}
          >
            Last Page
          </Button>
        </Fragment>
      )}
    </nav>
  );
}

Pagination.propTypes = {
  page: PropTypes.number.isRequired,
  count: PropTypes.number.isRequired,
  setLoading: PropTypes.func.isRequired,
  setPage: PropTypes.func.isRequired,
};

export default Pagination;
