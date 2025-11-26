import React from 'react';
import { Avatar, Grid, Typography } from '@material-ui/core';

import { useUserContext } from '../../contexts/userContext';

import useStyles from './styles';

const Profile = () => {
  const { user: { user } } = useUserContext();
  const classes = useStyles();

  return (
    <Grid container direction="column" alignItems="center" className={classes.wrapper}>
      <Avatar src={user.avatar} />
      <div className={classes.infoBox}>
        <Typography variant="subtitle2" color="textSecondary">Name</Typography>
        <Typography>{user.name}</Typography>
      </div>
      <div className={classes.infoBox}>
        <Typography variant="subtitle2" color="textSecondary">Email</Typography>
        <Typography>{user.email}</Typography>
      </div>
    </Grid>
  );
};

export default Profile;
