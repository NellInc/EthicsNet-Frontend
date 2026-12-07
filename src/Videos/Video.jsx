import React from 'react';

import { useStyles } from './style';
import Category from '../Components/Category';
import DeleteVideo from './DeleteVideo';
import EditVideo from './EditVideo';
import {
  buildYouTubeEmbedUrl,
  safeExternalUrl,
  safeImageSrc,
} from '../utils/security';

function Video({ el, deleteVideo, editVideo }) {
  const { classes } = useStyles();
  const {
    _id,
    title,
    videoUrl,
    videoStart,
    videoEnd,
    description,
    selectedPerson,
    contentAction,
    toneForm,
  } = el;

  const embedUrl = buildYouTubeEmbedUrl(videoUrl, {
    start: videoStart,
    end: videoEnd,
    autoplay: false,
  });
  const safeUrl = safeExternalUrl(videoUrl);
  const safePersonImg = safeImageSrc(selectedPerson);

  return (
    <div className={classes.video}>
      {embedUrl && (
        <iframe
          title={title ? `Annotated video: ${title}` : `Annotated video ${_id}`}
          src={embedUrl}
          width='100%'
          height='500px'
          frameBorder='0'
          allowFullScreen
        ></iframe>
      )}

      <h2>{title}</h2>

      {videoUrl && (
        <p>
          Url:{' '}
          {safeUrl ? (
            <a href={safeUrl} target='_blank' rel='noopener noreferrer'>
              {videoUrl}
            </a>
          ) : (
            <span>{videoUrl}</span>
          )}
        </p>
      )}
      <p>Start: {videoStart} </p>
      <p>End: {videoEnd}</p>
      <p>
        Description: {description ? description : 'no description provided'}
      </p>

      <hr className={classes.hr} />

      <p>Person doing the action: </p>
      {safePersonImg ? (
        <img
          src={safePersonImg}
          alt={title ? `Selected person in ${title}` : 'Selected person doing the action'}
        />
      ) : (
        <p>No person snapshot recorded.</p>
      )}

      <hr className={classes.hr} />

      <Category
        title='Content/Action'
        categoryRangeContentAction={contentAction}
      />

      <Category title='Tone/Form' categoryRangeContentAction={toneForm} />

      <hr className={classes.hr} />

      <div className={classes.buttons}>
        <DeleteVideo
          title={title}
          id={_id}
          deleteVideo={deleteVideo}
        />

        <EditVideo
          title={title}
          id={_id}
          contentAction={contentAction}
          toneForm={toneForm}
          editVideo={editVideo}
          description={description}
        />
      </div>
    </div>
  );
}

export default Video;
