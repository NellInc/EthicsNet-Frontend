import React, { useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import TextField from '@mui/material/TextField';

import { useStyles } from './style';
import RangeSlider from '../Slider';

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction='up' ref={ref} {...props} />;
});

export default function EditImage({
  title,
  id,
  image,
  editImage,
  description,
  category,
  contentAction,
  toneForm,
}) {
  const { classes } = useStyles();
  const [open, setOpen] = useState(false);

  const [contentAction1, setContentAction] = useState(contentAction);
  const [toneForm1, setToneForm] = useState(toneForm);

  const [values, setValues] = useState({
    title: title ?? '',
    category: category ?? '',
    description: description ?? '',
  });

  const handleChange = name => event => {
    setValues(prev => ({ ...prev, [name]: event.target.value }));
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleCloseSave = async () => {
    setOpen(false);

    const data = {
      ...values,
      contentAction: contentAction1,
      toneForm: toneForm1,
    };

    editImage(id, data);
  };

  const handleCloseCancel = () => {
    setOpen(false);
  };

  const dialogTitleId = `edit-image-dialog-title-${id}`;

  return (
    <div>
      <Button
        style={{ marginLeft: 10 }}
        color='primary'
        variant='outlined'
        onClick={handleClickOpen}
      >
        Edit
      </Button>

      <Dialog
        maxWidth='md'
        open={open}
        TransitionComponent={Transition}
        onClose={handleCloseCancel}
        aria-labelledby={dialogTitleId}
      >
        <DialogTitle id={dialogTitleId}>Edit Image</DialogTitle>
        <DialogContent style={{ display: 'flex', flexDirection: 'column' }}>
          <TextField
            id={`image-title-${id}`}
            label='Image title'
            value={values.title}
            onChange={handleChange('title')}
            margin='normal'
            required
          />

          <TextField
            id={`image-description-${id}`}
            label='Image description'
            multiline
            rows={4}
            value={values.description}
            onChange={handleChange('description')}
            margin='normal'
            required
          />

          <div>
            <RangeSlider
              range={contentAction1}
              setValue={setContentAction}
              name='Content/Action'
            />
            <RangeSlider
              range={toneForm1}
              setValue={setToneForm}
              name='Tone/Form'
            />
          </div>

          {image && (
            <img
              src={image}
              alt={title || 'Annotated image'}
              className={classes.editImage}
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button
            variant='outlined'
            onClick={handleCloseCancel}
            color='inherit'
          >
            Cancel
          </Button>
          <Button
            variant='outlined'
            onClick={handleCloseSave}
            color='secondary'
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
