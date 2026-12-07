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
  headline: {
    marginTop: 20,
    padding: 20,
    border: '1px solid #ddd',
  },
  gender: {
    marginBottom: 10,
  },
}));
