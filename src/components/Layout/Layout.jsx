import React, { useState } from 'react';
import { Switch, Redirect } from 'react-router-dom';

import Toolbar from '../Toolbar';
import Menu from '../Menu';
import SecureRoute from '../SecureRoute/SecureRoute';
import { LAYOUT_VIEWS, PROJECTS_LIST_VIEW } from '../../routes';

import './style.css';

const Layout = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleDrawer = () => setIsDrawerOpen((isOpen) => !isOpen);

  return (
    <>
      <Toolbar
        handleDrawerOpen={toggleDrawer}
        isDrawerOpen={isDrawerOpen}
      />
      <Menu isDrawerOpen={isDrawerOpen} handleDrawerClose={toggleDrawer} />
      <div className={isDrawerOpen ? 'content-wrapper shift' : 'content-wrapper'}>
        <Switch>
          <Redirect from="/" to={PROJECTS_LIST_VIEW.path} exact />
          {LAYOUT_VIEWS.map((view) => <SecureRoute key={view.path} {...view} exact />)}
        </Switch>
      </div>
    </>
  );
};

export default Layout;
