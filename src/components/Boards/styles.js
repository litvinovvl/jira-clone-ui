import { makeStyles } from '@material-ui/core';

const useStyles = makeStyles(() => ({
  warningWrapper: {
    margin: 20,
    position: 'relative',
    top: 20,
  },
  wrapper: {
    padding: 20,
    display: 'flex',
    flexDirection: 'column',
  },
  actionBtns: {
    padding: 20,
    display: 'flex',
    justifyContent: 'flex-end',
  },
}));

export default useStyles;
