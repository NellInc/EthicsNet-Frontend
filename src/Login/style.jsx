import { makeStyles } from 'tss-react/mui';

export const useStyles = makeStyles()((theme) => ({
  textField: {
    marginLeft: theme.spacing(1),
    marginRight: theme.spacing(1),
    width: '47%',
    '@media (max-width:600px)': {
      width: '100%',
      marginLeft: 0,
      marginRight: 0,
    },
  },
  submit: {
    marginTop: '20px',
  },
  loaderWrapper: {
    height: '50vh',
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  link: {
    color: '#0b57d0',
    textDecoration: 'underline',
    display: 'inline-block',
    padding: '4px 2px',
    '&:hover': {
      cursor: 'pointer',
    },
  },
  account: {
    fontSize: 15,
  },
}));
