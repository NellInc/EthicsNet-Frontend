import React, { useState, useContext, useRef } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import ReCAPTCHA from 'react-google-recaptcha';
import '../App.css';

import TermsAndConditions from '../TermsAndConditions';
import PrivacyPolicy from '../PrivacyPolicy';
import { Notification } from '../Store';
import { Loader } from '../components';
import { useStyles } from './style';
import API from '../globals';

const DEFAULT_RECAPTCHA_SITE_KEY = '6LcxVMUUAAAAANTT9RCdIyHNbYTTC6cDwNARknvT';

function hasRequiredRegistrationFields(formValues, tokenValue) {
  return Boolean(
    tokenValue &&
      formValues.firstName.trim() !== '' &&
      formValues.lastName.trim() !== '' &&
      formValues.email.trim() !== '' &&
      formValues.password !== ''
  );
}

function Register() {
  const { classes } = useStyles();
  const notification = useContext(Notification);
  const [loading, setLoading] = useState(false);
  const [showTerms, setShowTerms] = useState(0);
  const [captchaToken, setCaptchaToken] = useState('');
  const [passCaptcha, setPassCaptcha] = useState(false);

  const recaptchaRef = useRef(null);
  const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY || DEFAULT_RECAPTCHA_SITE_KEY;

  const [values, setValues] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    age: '',
    gender: '',
  });

  const handleChange = name => event => {
    const nextValues = { ...values, [name]: event.target.value };
    setValues(nextValues);

    const activeCaptcha =
      captchaToken || recaptchaRef.current?.getValue?.() || '';
    setPassCaptcha(hasRequiredRegistrationFields(nextValues, activeCaptcha));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const { message, data } = await API.post('/auth/register', values);
      if (message) {
        notification(message);
      }
      const { token, user } = data;
      localStorage.setItem('userId', user._id);
      localStorage.setItem('userName', user.firstName);
      localStorage.setItem('isLogged', 'true');
      localStorage.setItem('lastclear', String(Date.now()));
      localStorage.setItem('token', token);
      window.location.reload();
    } catch (error) {
      console.error(error);
      notification(error.message, 'Error', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const onChange = value => {
    const activeToken = value || '';
    setCaptchaToken(activeToken);
    setPassCaptcha(hasRequiredRegistrationFields(values, activeToken));
  };

  async function next() {
    if (showTerms === 1) {
      setShowTerms(2);
      return;
    }

    if (!passCaptcha) {
      notification(
        'Please complete all required fields and reCAPTCHA verification.',
        'Validation error',
        'danger'
      );
      return;
    }

    setLoading(true);
    try {
      await API.get(`/auth/email/${encodeURIComponent(values.email.trim())}`);
      setShowTerms(current => current + 1);
    } catch (error) {
      notification(error.message, 'Error', 'danger');
    } finally {
      setLoading(false);
    }
  }

  function previous() {
    setShowTerms(current => Math.max(0, current - 1));
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <div className={classes.container}>
      <header>
        <h1 className='App-header'>EthicsNet - Sign up</h1>
      </header>

      <hr />

      <form onSubmit={handleSubmit}>
        <div>
          <TextField
            required
            className={classes.textField}
            id='first-name'
            label='First Name'
            autoComplete='given-name'
            value={values.firstName}
            onChange={handleChange('firstName')}
            margin='normal'
          />

          <TextField
            required
            className={classes.textField}
            id='last-name'
            label='Last Name'
            autoComplete='family-name'
            value={values.lastName}
            onChange={handleChange('lastName')}
            margin='normal'
          />
        </div>
        <div>
          <TextField
            required
            className={classes.textField}
            id='email'
            type='email'
            label='Email'
            autoComplete='email'
            value={values.email}
            onChange={handleChange('email')}
            margin='normal'
          />
          <TextField
            required
            className={classes.textField}
            id='password'
            type='password'
            label='Password'
            autoComplete='new-password'
            value={values.password}
            onChange={handleChange('password')}
            margin='normal'
          />
        </div>
        <div className={classes.gender}>
          <TextField
            className={classes.textField}
            id='gender'
            type='text'
            label='Gender'
            autoComplete='sex'
            value={values.gender}
            onChange={handleChange('gender')}
            margin='normal'
          />
        </div>

        <ReCAPTCHA
          sitekey={siteKey}
          onChange={onChange}
          ref={recaptchaRef}
          style={{ display: showTerms ? 'none' : 'block' }}
        />

        {!showTerms && (
          <Button
            className={classes.submit}
            type='button'
            onClick={next}
            variant='contained'
            color='primary'
            disabled={!passCaptcha}
          >
            Next
          </Button>
        )}
        {showTerms > 0 && (
          <div className={classes.headline}>
            To create an EthicsNet Account, you’ll need to agree to the{' '}
            <a
              href='https://www.termsfeed.com/terms-conditions/729e707a3a2a572778819a2b17eeec2b'
              target='_blank'
              rel='noopener noreferrer'
            >
              Terms of Service
            </a>{' '}
            below. In addition, when you create an account, we process your
            information as described in our{' '}
            <a
              href='https://www.termsfeed.com/privacy-policy/9966271a11492eb0ef2fd7776baaa38c'
              target='_blank'
              rel='noopener noreferrer'
            >
              Privacy Policy
            </a>
            .
          </div>
        )}
        {showTerms === 1 && (
          <div>
            <TermsAndConditions />
            <Button
              className={classes.submit}
              type='button'
              onClick={next}
              variant='contained'
              color='primary'
            >
              Next
            </Button>
          </div>
        )}
        {showTerms === 2 && (
          <div>
            <PrivacyPolicy />

            <Button
              className={classes.submit}
              style={{ marginRight: 10 }}
              type='button'
              onClick={previous}
              variant='contained'
              color='primary'
            >
              Previous
            </Button>

            <Button
              className={classes.submit}
              type='submit'
              variant='contained'
              color='primary'
            >
              I agree
            </Button>
          </div>
        )}
      </form>
    </div>
  );
}

export default Register;
