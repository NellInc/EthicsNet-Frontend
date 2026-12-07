import React, { useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import TextField from '@mui/material/TextField';

import RangeSlider from '../Slider';

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction='up' ref={ref} {...props} />;
});

export default function EditAnnotation({ editAnnotation, el }) {
  const [open, setOpen] = useState(false);
  const {
    content,
    _id,
    categoryRangeContentAction,
    categoryRangeToneForm,
  } = el;

  const [contentAction, setContentAction] = useState(
    categoryRangeContentAction
  );
  const [toneForm, setToneForm] = useState(categoryRangeToneForm);

  const [values, setValues] = useState({
    content: content ?? '',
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
      content: values.content,
      categoryRangeContentAction: contentAction,
      categoryRangeToneForm: toneForm,
    };

    editAnnotation(_id, data);
  };

  const handleCloseCancel = () => {
    setOpen(false);
  };

  const dialogTitleId = `edit-annotation-title-${_id}`;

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
        open={open}
        maxWidth='md'
        TransitionComponent={Transition}
        onClose={handleCloseCancel}
        aria-labelledby={dialogTitleId}
      >
        <DialogTitle id={dialogTitleId}>Edit Annotation</DialogTitle>
        <DialogContent style={{ display: 'flex', flexDirection: 'column' }}>
          <TextField
            id={`edit-annotation-content-${_id}`}
            label='Text annotation content'
            multiline
            rows={4}
            value={values.content}
            onChange={handleChange('content')}
            margin='normal'
            required
          />
          <div>
            <RangeSlider
              range={contentAction}
              setValue={setContentAction}
              name='Content/Action'
            />
            <RangeSlider
              range={toneForm}
              setValue={setToneForm}
              name='Tone/Form'
            />
          </div>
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
