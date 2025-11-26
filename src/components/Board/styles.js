import { makeStyles } from '@material-ui/core';

const useStyles = makeStyles(() => ({
  actionBtns: {
    padding: 20,
    display: 'flex',
    justifyContent: 'flex-end',
    '& > *': {
      margin: '0 10px',
    },
  },
  column: {
    margin: '0 10px 20px 10px',
  },
  tasks: {
    backgroundColor: 'lightgrey',
    height: 'calc(100vh - 185px)',
    overflow: 'auto',
  },
  card: {
    margin: '40px 10px 10px',
    padding: 10,
    overflow: 'visible',
    borderRadius: 16,
  },
  userAvatar: {
    position: 'relative',
    top: -44,
    left: 'calc(50% - 36px)',
    height: 72,
    width: 72,
  },
  cardContent: {
    marginTop: -40,
    position: 'relative',
  },
  commentIcon: {
    position: 'absolute',
    right: 0,
    top: -10,
  },
  taskDescriptionWrapper: {
    marginTop: 16,
    padding: '10px',
  },
  taskTitle: {
    fontWeight: 'bold',
    marginBottom: 10,
  },
  taskDescription: {
    paddingRight: 12,
    wordBreak: 'break-word',
  },
  taskDataTitles: {
    '& > *': {
      padding: '4px 0',
      textAlign: 'end',
    },
  },
  data: {
    '& > *': {
      fontSize: 12,
      padding: '6px 0',
      textAlign: 'end',
    },
  },
}));

export default useStyles;
