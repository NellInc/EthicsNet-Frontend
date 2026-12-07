import { makeStyles } from 'tss-react/mui';

export const useStyles = makeStyles()((theme) => ({
  loaderWrapper: {
    height: '50vh',
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    textAlign: 'center',
    fontSize: '1.5rem',
    fontWeight: 500,
  },
  textField: {
    width: '100%',
    maxWidth: '410px',
    boxSizing: 'border-box',
    marginLeft: theme.spacing(1),
    marginRight: theme.spacing(1),
    '@media (max-width:600px)': {
      marginLeft: 0,
      marginRight: 0,
    },
  },
  info: {
    marginTop: '20px',
  },
  buttonsWrapper: {
    marginTop: '20px',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
}));
