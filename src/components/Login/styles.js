import { makeStyles } from '@material-ui/core';

import bgImage from '../../assets/images/login-bg.jpeg';

export default makeStyles(() => ({
  layout: {
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: `url(${bgImage})`,
  },
  formWrapper: {
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
    width: 500,
    padding: '30px 30px 20px',
    display: 'flex',
    flexDirection: 'column',
  },
}));
