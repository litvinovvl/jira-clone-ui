import { makeStyles } from '@material-ui/core';

const useStyles = makeStyles((theme) => ({
  actionsWrapper: {
    display: 'flex',
    justifyContent: 'flex-end',
    padding: 20,
    '& > *': {
      margin: '0 10px',
    },
  },
  warningsBox: {
    padding: 20,
    '& > *': {
      margin: '10px 0',
    },
  },
  sprintWrapper: {
    margin: 20,
    padding: '10px 40px 20px',
    backgroundColor: theme.palette.background.default,
  },
  sprintHeader: {
    display: 'flex',
    alignItems: 'center',
  },
  formControl: {
    minWidth: 194,
    '& > label': {
      top: -8,
      left: 14,
      color: '#a9a9a9',
    },
  },
  editSprintBtn: {
    margin: '0 6px',
  },
  closeSprintBtn: {
    marginLeft: 'auto',
    padding: '0 5px',
    maxHeight: '36px',
  },
  listItem: {
    '& > *': {
      margin: '0 10px',
    },
  },
  taskInfo: {
    marginRight: 10,
    minWidth: 108,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  avatar: {
    width: 24,
    height: 24,
  },
  badge: {
    '& > *': {
      fontSize: 10,
      height: 18,
      padding: '0 10px',
    },
  },
}));

export default useStyles;
