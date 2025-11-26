import Login from '../components/Login';
import Registration from '../components/Registration';
import Layout from '../components/Layout';
import Projects from '../components/Projects';
import Profile from '../components/Profile';
import Boards from '../components/Boards';
import Board from '../components/Board';
import Backlog from '../components/Backlog';

export const LOGIN_VIEW = {
  path: '/login',
  component: Login,
};

export const SIGNUP_VIEW = {
  path: '/signup',
  component: Registration,
};

export const MAIN_VIEW = {
  path: '/',
  component: Layout,
};

export const PROJECTS_LIST_VIEW = {
  path: '/projects',
  component: Projects,
};

export const USER_PROFILE_VIEW = {
  path: '/profile',
  component: Profile,
};

export const BOARDS_VIEW = {
  path: '/projects/:projectId/boards',
  component: Boards,
};

export const BOARD_VIEW = {
  path: '/projects/:projectId/boards/:boardId',
  component: Board,
};

export const BACKLOG_VIEW = {
  path: '/projects/:projectId/boards/:boardId/backlog',
  component: Backlog,
};

const COMMON_VIEWS = [
  LOGIN_VIEW,
  SIGNUP_VIEW,
];

const SECURE_VIEWS = [
  MAIN_VIEW,
];

const LAYOUT_VIEWS = [
  PROJECTS_LIST_VIEW,
  USER_PROFILE_VIEW,
  BOARDS_VIEW,
  BOARD_VIEW,
  BACKLOG_VIEW,
];

export {
  COMMON_VIEWS,
  SECURE_VIEWS,
  LAYOUT_VIEWS,
};
