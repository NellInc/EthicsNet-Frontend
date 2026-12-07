import React, { useEffect, useState } from 'react';

import { apiFetch } from '../globals';
import { useStyles } from './style';
import { Loader } from '../components';
import { safeExternalUrl, safeImageSrc } from '../utils/security';

function GetAllImages() {
  const { classes } = useStyles();

  const [loading, setLoading] = useState(true);
  const [images, setImages] = useState([]);

  useEffect(() => {
    async function getImageData() {
      try {
        const token = localStorage.getItem('token');
        const response = await apiFetch(`/api/user/images/all`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();
        setImages(Array.isArray(data?.images) ? data.images : []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    getImageData();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div>
      <h1 className={classes.title}>All images</h1>
      {images.map(el => {
        const safeSrc = safeImageSrc(el.image);
        const safeFont = safeExternalUrl(el.imageFont);
        return (
          <div key={el._id} className={classes.image}>
            <p className={classes.title}>{el.title}</p>
            <hr className={classes.hr} />
            {safeSrc && (
              <img
                className={classes.img}
                src={safeSrc}
                alt={el.title || 'Annotated image'}
              />
            )}
            <hr className={classes.hr} />
            {el.imageFont && (
              <p className={classes.font}>
                Font:{' '}
                {safeFont ? (
                  <a href={safeFont} target='_blank' rel='noopener noreferrer'>
                    {el.imageFont}
                  </a>
                ) : (
                  <span>{el.imageFont}</span>
                )}
              </p>
            )}
            <p className={classes.description}>{el.description}</p>
          </div>
        );
      })}
    </div>
  );
}

export default GetAllImages;
