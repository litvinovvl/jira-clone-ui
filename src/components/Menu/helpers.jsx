import React from 'react';
import ProjectsIcon from '@material-ui/icons/AttachMoney';
import DashboardIcon from '@material-ui/icons/Dashboard';
import BacklogIcon from '@material-ui/icons/Dvr';
import { generatePath } from 'react-router';
import { PROJECTS_LIST_VIEW, BOARDS_VIEW, BACKLOG_VIEW } from '../../routes';

// eslint-disable-next-line import/prefer-default-export
export const getListItems = (history) => {
  const listItems = [
    {
      text: 'Projects',
      icon: <ProjectsIcon />,
      onClick: () => {
        history.push(PROJECTS_LIST_VIEW.path);
      },
    },
  ];

  if (history.location.pathname.includes('/boards')) {
    const projectId = history.location.pathname.split('/')[2];

    listItems.push({
      text: 'Boards',
      icon: <DashboardIcon />,
      onClick: () => {
        history.push(generatePath(
          BOARDS_VIEW.path, { projectId },
        ));
      },
    });
  }

  if (history.location.pathname.includes('/boards/')) {
    const projectId = history.location.pathname.split('/')[2];
    const boardId = history.location.pathname.split('/')[4];

    listItems.push({
      text: 'Backlog',
      icon: <BacklogIcon />,
      onClick: () => {
        history.push(generatePath(
          BACKLOG_VIEW.path, { projectId, boardId },
        ));
      },
    });
  }

  return listItems;
};
