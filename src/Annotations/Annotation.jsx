import React from 'react';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';

import { useStyles } from './style';
import EditAnnotation from './EditAnnotation';
import Category from '../Components/Category';
import DeleteDialog from '../DeleteDialog';
import { safeExternalUrl } from '../utils/security';

function Annotation({
  handleClose,
  filterAnotations,
  idToDelete,
  el,
  handleAnotationClick,
  open,
  editAnnotation,
}) {
  const { classes } = useStyles();
  const safeFontUrl = safeExternalUrl(el.font);

  return (
    <Card className={classes.paper}>
      <DeleteDialog
        content={el.content}
        open={open}
        handleClose={handleClose}
        id={idToDelete}
        elId={el._id}
        filterAnotations={filterAnotations}
      />

      <p>Annotation: </p>
      <p className={classes.content}>{el.content}</p>
      <hr className={classes.hr} />

      {/* Keep compatible with the extension's text annotation flow */}
      {el.category ? (
        <div className={classes.categoryWrapper}>
          <span className={classes.category}>{el.category}</span>
          <br />
        </div>
      ) : (
        <div>
          <Category
            title='Content/Action'
            categoryRangeContentAction={el.categoryRangeContentAction}
          />

          <Category
            title='Tone/Form'
            categoryRangeContentAction={el.categoryRangeToneForm}
          />

          <hr className={classes.hr} />
        </div>
      )}

      {!el.font || el.font === 'none' ? null : (
        <small className={classes.font}>
          Annotated from:{' '}
          {safeFontUrl ? (
            <a target='_blank' rel='noopener noreferrer' href={safeFontUrl}>
              {el.font}
            </a>
          ) : (
            <span>{el.font}</span>
          )}
        </small>
      )}

      <p className={classes.date}>{el.createdAt?.substring(0, 10) || ''} </p>

      <div className={classes.buttons}>
        <Button
          color='secondary'
          variant='outlined'
          onClick={() => handleAnotationClick(el._id, 'delete')}
        >
          Delete
        </Button>

        <EditAnnotation
          editAnnotation={editAnnotation}
          el={el}
          style={{ marginLeft: 10 }}
        />
      </div>
    </Card>
  );
}

export default Annotation;
