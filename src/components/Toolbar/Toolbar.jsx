import React from 'react';
import {
  Toolbar, IconButton, Typography, AppBar, Button, Avatar,
} from '@material-ui/core';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import MenuIcon from '@material-ui/icons/Menu';
import { useHistory } from 'react-router';

import AuthService from '../../services/Auth';
import { useUserContext } from '../../contexts/userContext';
import { LOGIN_VIEW, USER_PROFILE_VIEW } from '../../routes';

import useStyles from './styles';

const ToolbarComponent = ({ handleDrawerOpen, isDrawerOpen }) => {
  const { logout: handleLogout, user: userData } = useUserContext();
  const history = useHistory();
  const authService = new AuthService();

  const classes = useStyles();

  const logout = async () => {
    await authService.logout();
    handleLogout(null);
    history.push(LOGIN_VIEW.path);
  };

  const openUserProfile = () => {
    history.push(USER_PROFILE_VIEW.path);
  };

  return (
    <AppBar className={classnames(classes.appBar, { [classes.shift]: isDrawerOpen })}>
      <Toolbar color="primary">
        {!isDrawerOpen && (
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
          >
            <MenuIcon />
          </IconButton>
        )}
        <Typography variant="h6" noWrap>
          Ignis
        </Typography>
        <div className={classes.actions}>
          <IconButton className={classes.userAvatar} onClick={openUserProfile}>
            <Avatar src={userData.user.avatar} />
          </IconButton>
          <Button color="inherit" onClick={logout}>Logout</Button>
        </div>
      </Toolbar>
    </AppBar>
  );
};

ToolbarComponent.propTypes = {
  handleDrawerOpen: PropTypes.func.isRequired,
  isDrawerOpen: PropTypes.bool.isRequired,
};

export default ToolbarComponent;
