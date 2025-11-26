import { makeStyles } from '@material-ui/core';

export default makeStyles(() => ({
  usersWrapper: {
    margin: '24px 0 0',
  },
  addUserContainer: {
    '& > *': {
      maxWidth: '36%',
      marginRight: 20,
    },
  },
  addUserBtn: {
    margin: '24px 0',
  },
}));
