import React, { useState, useEffect, useContext } from 'react';

import Pagination from '../Components/Pagination';
import { useStyles } from './style';
import { Loader } from '../components';
import { Notification } from '../Store';
import API from '../globals';
import { parseYouTubeId } from '../utils/security';
import { setPageMetadata } from '../utils/seo';

import Video from './Video';

function Videos() {
  const { classes } = useStyles();

  const notification = useContext(Notification);

  const [loading, setLoading] = useState(true);
  const [videos, setVideos] = useState([]);

  const [page, setPage] = useState(1);
  const [count, setCount] = useState(0);

  useEffect(() => {
    setPageMetadata({
      title: `EthicsNet - Videos - ${page}`,
      robots: 'noindex, nofollow',
    });
  }, [page]);

  useEffect(() => {
    async function getVideoData() {
      try {
        const { data } = await API.get(`/api2/video/${page}`);
        setVideos(Array.isArray(data?.videos) ? data.videos : []);
        setCount(Number(data?.count) || 0);
      } catch (error) {
        notification(error.message, 'Error', 'danger');
      } finally {
        setLoading(false);
      }
    }

    getVideoData();
  }, [page, notification]);

  async function deleteVideo(id) {
    setLoading(true);
    try {
      await API.delete(`/api2/video/${encodeURIComponent(id)}`);
      const { data } = await API.get(`/api2/video/${page}`);
      setVideos(Array.isArray(data?.videos) ? data.videos : []);
      setCount(Number(data?.count) || 0);
    } catch (error) {
      notification(error.message, 'Error', 'danger');
    } finally {
      setLoading(false);
    }
  }

  async function editVideo(id, newData) {
    setLoading(true);
    try {
      await API.put(`/api2/video/edit/${encodeURIComponent(id)}`, newData);
      const { data } = await API.get(`/api2/video/${page}`);
      setVideos(Array.isArray(data?.videos) ? data.videos : []);
      setCount(Number(data?.count) || 0);
    } catch (error) {
      notification(error.message, 'Error', 'danger');
    } finally {
      setLoading(false);
    }
  }

  const videoElements = videos.map(el => (
    <Video
      key={el._id}
      youtube_parser={parseYouTubeId}
      el={el}
      deleteVideo={deleteVideo}
      editVideo={editVideo}
    />
  ));

  if (loading) {
    return <Loader />;
  }

  if (!videos.length) {
    return (
      <div style={{ textAlign: 'center' }}>
        you haven't annotated any video yet...
      </div>
    );
  }

  return (
    <div className={classes.root}>
      <h1 className={classes.title}>All videos</h1>

      {videoElements}

      <Pagination
        setPage={setPage}
        setLoading={setLoading}
        count={count}
        page={page}
      />
    </div>
  );
}

export default Videos;
