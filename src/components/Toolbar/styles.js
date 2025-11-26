import { makeStyles } from '@material-ui/core';

import bgImage from '../../assets/images/login-bg.jpeg';

export default makeStyles(() => ({
  actions: {
    marginLeft: 'auto !important',
  },
  appBar: {
    background: `url(${bgImage})`,
  },
  shift: {
    width: 'calc(100% - 200px) !important',
    transition: 'width 225ms cubic-bezier(0, 0, 0.2, 1) 0ms !important',
  },
}));
