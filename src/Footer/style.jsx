import { makeStyles } from 'tss-react/mui';

export const useStyles = makeStyles()((theme) => ({
  footer: {
    border: '1px solid #000',
    textAlign: 'center',
    width: '100%',
    bottom: '1px',
    color: '#fff',
    background: theme.palette.primary.main,
    fontSize: 14,
    padding: '10px 0',
  },
  nav: {
    margin: '8px 0',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '4px',
  },
  link: {
    color: '#ffffff',
    textDecoration: 'underline',
    display: 'inline-flex',
    alignItems: 'center',
    minHeight: '24px',
    padding: '4px 6px',
  },
  p: {
    margin: '12px 0',
  },
}));
