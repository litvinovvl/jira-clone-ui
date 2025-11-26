import { makeStyles } from '@material-ui/core';

export default makeStyles(() => ({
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
  projectLogo: {
    marginRight: 24,
  },
  code: {
    flex: '0 1 100px',
  },
  addBtn: {
    alignSelf: 'flex-end',
  },
}));
