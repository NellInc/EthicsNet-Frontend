import React from 'react';

import { useStyles } from './style';
import DeleteImage from './DeleteImage';
import EditImage from './EditImage';
import Category from '../Components/Category';
import { safeExternalUrl, safeImageSrc } from '../utils/security';

function Image({ el, deleteImage, editImage }) {
  const { classes } = useStyles();

  const {
    _id,
    title,
    image,
    imageFont,
    description,
    contentAction,
    toneForm,
  } = el;

  const safeSrc = safeImageSrc(image);
  const safeFont = safeExternalUrl(imageFont);

  return (
    <div className={classes.image}>
      <p className={classes.title}>{title}</p>
      <hr className={classes.hr} />
      <div className={classes.imgWrapper}>
        {safeSrc && (
          <img
            className={classes.img}
            src={safeSrc}
            alt={title || 'Annotated image'}
          />
        )}
      </div>
      <hr className={classes.hr} />
      {imageFont && (
        <p className={classes.font}>
          Font:{' '}
          {safeFont ? (
            <a href={safeFont} target='_blank' rel='noopener noreferrer'>
              {imageFont}
            </a>
          ) : (
            <span>{imageFont}</span>
          )}
        </p>
      )}

      <p className={classes.description}>{description}</p>

      <hr className={classes.hr2} />

      <Category
        title='Content/Action'
        categoryRangeContentAction={contentAction}
      />

      <Category title='Tone/Form' categoryRangeContentAction={toneForm} />

      <hr className={classes.hr2} />

      <div className={classes.buttons}>
        <DeleteImage
          title={title}
          id={_id}
          image={safeSrc}
          deleteImage={deleteImage}
        />
        <EditImage
          title={title}
          id={_id}
          image={safeSrc}
          editImage={editImage}
          contentAction={contentAction}
          toneForm={toneForm}
          description={description}
        />
      </div>
    </div>
  );
}

export default Image;
