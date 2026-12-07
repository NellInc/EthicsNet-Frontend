import { useSoftNavigate } from '../hooks/useSoftNavigate';
import React, { useContext, useEffect, Fragment } from 'react';
import { Routes, Route } from 'react-router-dom';
import Paper from '@mui/material/Paper';
import CircularProgress from '@mui/material/CircularProgress';
import Container from '@mui/material/Container';

import Navbar from '../Navbar';
import Footer from '../Footer';
import Landing from '../Landing';
import Register from '../Register';
import Login from '../Login';
import Profile from '../Profile';
import Annotations from '../Annotations';
import NotFound from '../NotFound';
import Anotation from '../Annotation';
import Home from '../Home';
import LoggedOut from '../LoggedOut';
import NewAnnotation from '../NewAnnotation';
import Screenshot from '../Screenshot';
import Screenshot2 from '../Screenshot/Screenshot2';
import SaveImage from '../SaveImage';
import GetImages from '../GetImages';
import GetAllImages from '../GetAllImages';
import Videos from '../Videos';
import SaveVideo from '../SaveVideo';
import HowToUse from '../HowToUse';
import SaveVideoAction from '../SaveVideoAction';
import SelectPerson from '../SaveVideoAction/SelectPerson';
import PrivacyPolicy from '../PrivacyPolicy';
import TermsAndConditions from '../TermsAndConditions';
import EULA from '../EULA';
import About from '../About';
import Admin from '../Admin';
import UploadImage from '../SaveImage/UploadImage';
import SaveImageUpload from '../SaveImage/SaveImageUpload';

import {
  PrivateRoute,
  PublicRoute,
  AdminRoutes,
  PublicRouteRedirectHowtoUse,
} from '../RoutesTypes';
import { Loading } from '../Store';
import { useStyles } from './style';

function Main() {
  const { classes } = useStyles();
  const [loading] = useContext(Loading);
  const navigate = useSoftNavigate();

  useEffect(() => {
    const lastclear = Number(localStorage.getItem('lastclear'));
    const timeNow = Date.now();

    if (localStorage.getItem('isLogged') === 'true' && Number.isFinite(lastclear) && lastclear > 0) {
      if (timeNow - lastclear > 1000 * 60 * 60 * 24 * 30) {
        localStorage.clear();
        localStorage.setItem('lastclear', String(timeNow));
        navigate('/logged-out');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <Fragment>
        <a href='#main-content' className='skip-link'>
          Skip to main content
        </a>
        <Navbar />
        <main
          id='main-content'
          tabIndex={-1}
          aria-busy='true'
          className={classes.loaderWrapper}
        >
          <CircularProgress aria-label='Loading application' />
        </main>
        <Footer />
      </Fragment>
    );
  }

  return (
    <Fragment>
      <a href='#main-content' className='skip-link'>
        Skip to main content
      </a>
      <Navbar />
      <main id='main-content' tabIndex={-1}>
        <Container className={classes.root} maxWidth='md'>
          <Paper className={classes.paper} elevation={2}>
            <Routes>
              <Route
                path='/'
                element={
                  <PrivateRoute title='EthicsNet - Home'>
                    <Home />
                  </PrivateRoute>
                }
              />

              <Route
                path='/register'
                element={
                  <PublicRouteRedirectHowtoUse
                    title='EthicsNet - Sign up'
                    description='Create an EthicsNet account to contribute ethical and cultural context annotations.'
                    restricted={true}
                  >
                    <Register />
                  </PublicRouteRedirectHowtoUse>
                }
              />

              <Route
                path='/login'
                element={
                  <PublicRoute
                    title='EthicsNet - Login'
                    description='Sign in to EthicsNet to annotate text, images, and videos for machine ethics research.'
                    restricted={true}
                  >
                    <Login />
                  </PublicRoute>
                }
              />

              <Route
                path='/about'
                element={
                  <PublicRoute
                    title='EthicsNet - About'
                    description='Release, authorship, and platform information for EthicsNet.'
                  >
                    <About />
                  </PublicRoute>
                }
              />

              <Route
                path='/profile'
                element={
                  <PrivateRoute title='EthicsNet - Profile'>
                    <Profile />
                  </PrivateRoute>
                }
              />

              <Route
                path='/upload'
                element={
                  <PrivateRoute title='EthicsNet - Upload Image'>
                    <UploadImage />
                  </PrivateRoute>
                }
              />
              <Route
                path='/save-upload-image'
                element={
                  <PrivateRoute title='EthicsNet - Upload Image Annotation'>
                    <SaveImageUpload />
                  </PrivateRoute>
                }
              />

              <Route
                path='/admin'
                element={
                  <AdminRoutes title='EthicsNet - Admin'>
                    <Admin />
                  </AdminRoutes>
                }
              />

              <Route
                path='/landing'
                element={
                  <PublicRoute
                    title='EthicsNet - About Us'
                    description='EthicsNet builds community datasets of ethical and cultural norms for machine ethics research.'
                  >
                    <Landing />
                  </PublicRoute>
                }
              />

              <Route
                path='/how-to-use'
                element={
                  <PublicRoute
                    title='EthicsNet - How to use'
                    description='Step-by-step guide to annotating text, images, and videos with the EthicsNet extension.'
                  >
                    <HowToUse />
                  </PublicRoute>
                }
              />

              <Route
                path='/privacy-policy'
                element={
                  <PublicRoute
                    title='EthicsNet - Privacy Policy'
                    description='Privacy policy and data handling practices for EthicsNet.'
                  >
                    <PrivacyPolicy />
                  </PublicRoute>
                }
              />

              <Route
                path='/terms-and-conditions'
                element={
                  <PublicRoute
                    title='EthicsNet - Terms and Conditions'
                    description='Terms and conditions for using the EthicsNet platform.'
                  >
                    <TermsAndConditions />
                  </PublicRoute>
                }
              />

              <Route
                path='/eula'
                element={
                  <PublicRoute
                    title='EthicsNet - End-User License Agreement'
                    description='End-user license agreement for the EthicsNet platform and extension.'
                  >
                    <EULA />
                  </PublicRoute>
                }
              />

              <Route
                path='/logged-out'
                element={
                  <PublicRoute
                    title='EthicsNet - Logged Out'
                    robots='noindex, nofollow'
                  >
                    <LoggedOut />
                  </PublicRoute>
                }
              />

              <Route
                path='/profile/annotations'
                element={
                  <PrivateRoute title='EthicsNet - Annotations'>
                    <Annotations />
                  </PrivateRoute>
                }
              />

              {/* Keep legacy route compatible with deployed browser extension */}
              <Route
                path='/profile/anotations'
                element={
                  <PrivateRoute title='EthicsNet - Annotations'>
                    <Annotations />
                  </PrivateRoute>
                }
              />

              <Route
                path='/annotations/new'
                element={
                  <PrivateRoute title='EthicsNet - New Annotation'>
                    <NewAnnotation />
                  </PrivateRoute>
                }
              />

              <Route
                path='/save-video-action'
                element={
                  <PrivateRoute title='EthicsNet - Save Video Action'>
                    <SaveVideoAction />
                  </PrivateRoute>
                }
              />

              <Route
                path='/profile/anotations/screenshots'
                element={
                  <PrivateRoute title='EthicsNet - Screenshot'>
                    <Screenshot2 />
                  </PrivateRoute>
                }
              />

              <Route
                path='/select-person-action'
                element={
                  <PrivateRoute title='EthicsNet - Select person'>
                    <SelectPerson />
                  </PrivateRoute>
                }
              />

              <Route
                path='/image/new'
                element={
                  <PrivateRoute title='EthicsNet - New Image'>
                    <Screenshot />
                  </PrivateRoute>
                }
              />

              <Route
                path='/image/save'
                element={
                  <PrivateRoute title='EthicsNet - Save Image'>
                    <SaveImage />
                  </PrivateRoute>
                }
              />

              <Route
                path='/video/save'
                element={
                  <PrivateRoute title='EthicsNet - Save Video'>
                    <SaveVideo />
                  </PrivateRoute>
                }
              />

              <Route
                path='/user/images'
                element={
                  <PrivateRoute title='EthicsNet - Images'>
                    <GetImages />
                  </PrivateRoute>
                }
              />

              <Route
                path='/user/videos'
                element={
                  <PrivateRoute title='EthicsNet - Videos'>
                    <Videos />
                  </PrivateRoute>
                }
              />

              <Route
                path='/user/images/all'
                element={
                  <PrivateRoute title='EthicsNet - All Images'>
                    <GetAllImages />
                  </PrivateRoute>
                }
              />

              <Route
                path='/profile/annotations/edit/:id'
                element={
                  <PrivateRoute title='EthicsNet - Edit Annotation'>
                    <Anotation />
                  </PrivateRoute>
                }
              />

              <Route
                path='*'
                element={
                  <PublicRoute
                    title='EthicsNet - Page Not Found'
                    robots='noindex, nofollow'
                  >
                    <NotFound />
                  </PublicRoute>
                }
              />
            </Routes>
          </Paper>
        </Container>
      </main>
      <Footer />
    </Fragment>
  );
}

export default Main;
