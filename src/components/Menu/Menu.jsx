import React from 'react';
import PropTypes from 'prop-types';
import { useHistory } from 'react-router-dom';
import {
  Drawer, Divider, IconButton, List, ListItem, ListItemIcon, ListItemText,
} from '@material-ui/core';
import ChevronLeftIcon from '@material-ui/icons/ChevronLeft';

import { getListItems } from './helpers';

import './style.css';

const Menu = ({ isDrawerOpen, handleDrawerClose }) => {
  const history = useHistory();
  const listItems = getListItems(history);

  return (
    <Drawer
      open={isDrawerOpen}
      variant="persistent"
      anchor="left"
      className="drawer"
    >
      <div className="drawer-header">
        <IconButton onClick={() => handleDrawerClose()}>
          <ChevronLeftIcon />
        </IconButton>
      </div>
      <Divider />
      <List>
        {
          listItems.map(({ icon, text, onClick }) => (
            <ListItem button key={text} onClick={onClick}>
              <ListItemIcon>{icon}</ListItemIcon>
              <ListItemText primary={text} />
            </ListItem>
          ))
        }
      </List>
    </Drawer>
  );
};

Menu.propTypes = {
  handleDrawerClose: PropTypes.func.isRequired,
  isDrawerOpen: PropTypes.bool.isRequired,
};

export default Menu;
