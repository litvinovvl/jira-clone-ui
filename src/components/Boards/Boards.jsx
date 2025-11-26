import React, { useEffect, useState } from 'react';
import { useHistory, useParams, generatePath } from 'react-router';
import {
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Button,
  ListItemSecondaryAction,
  IconButton,
} from '@material-ui/core';
import { Settings as SettingsIcon } from '@material-ui/icons';
import { Alert } from '@material-ui/lab';

import AddBoardModal from '../AddBoardModal';
import BoardSettingsModal from '../BoardSettingsModal';
import ProjectsService from '../../services/Projects';
import { useUserContext } from '../../contexts/userContext';
import { BOARD_VIEW } from '../../routes';

import useStyles from './styles';

const Boards = () => {
  const { user: { user: currentUser } } = useUserContext();
  const [project, setProject] = useState(null);
  const [boards, setBoards] = useState(null);
  const [addBoardModalOpen, setAddBoardModalOpen] = useState(false);
  const [boardSettingsModal, setBoardSettingsModal] = useState(false);
  const [openedBoard, setOpenedBoard] = useState(null);
  const { projectId } = useParams();
  const history = useHistory();
  const classes = useStyles();
  const projectsService = new ProjectsService();

  useEffect(async () => {
    const [fetchedProject, fetchedBoards] = await Promise.all([
      projectsService.getProject(projectId),
      projectsService.getBoards(projectId),
    ]);
    setProject(fetchedProject);
    setBoards(fetchedBoards);
  }, []);

  if (!(project && boards)) {
    return <LinearProgress color="secondary" />;
  }

  const openBoard = (id) => () => {
    history.push(generatePath(BOARD_VIEW.path, { projectId, boardId: id }));
  };

  const openAddBoardModal = () => {
    setAddBoardModalOpen(true);
  };

  const closeAddBoardModal = () => {
    setAddBoardModalOpen(false);
  };

  const openBoardSettingsModal = (board) => {
    setOpenedBoard(board);
    setBoardSettingsModal(true);
  };

  const closeBoardSettingsModal = () => {
    setBoardSettingsModal(false);
    setOpenedBoard(null);
  };

  const updateBoard = async (values) => {
    const res = await projectsService.updateBoard(projectId, openedBoard.id, values);

    const updatedBoards = boards.map((board) => (board.id === res.id ? res : board));
    setBoards(updatedBoards);
    closeBoardSettingsModal();
  };

  const handleBoardSettingsClick = (board) => () => {
    openBoardSettingsModal(board);
  };

  const addBoard = async (values) => {
    const { name, statuses, ...settings } = values;
    const enhancedValues = {
      name,
      settings,
      statuses,
    };
    const res = await projectsService.addBoard(projectId, enhancedValues);

    setBoards([res, ...boards]);
    closeAddBoardModal();
  };

  return (
    <div className={classes.wrapper}>
      {project.users.find((user) => user.id === currentUser.id).role_id === 1 && (
        <div className={classes.actionBtns}>
          <Button variant="contained" color="primary" onClick={openAddBoardModal}>Create Board</Button>
        </div>
      )}
      {!boards.length ? (
        <div className={classes.warningWrapper}>
          <Alert severity="warning">There are no boards for this project yet</Alert>
        </div>
      ) : (
        <List>
          {boards.map((board) => (
            <ListItem key={board.id} onClick={openBoard(board.id)} button divider dense>
              <ListItemText primary={board.name} />
              {project.users.find((user) => user.id === currentUser.id).role_id === 1 && (
                <ListItemSecondaryAction>
                  <IconButton size="small" onClick={handleBoardSettingsClick(board)}>
                    <SettingsIcon />
                  </IconButton>
                </ListItemSecondaryAction>
              )}
            </ListItem>
          ))}
        </List>
      )}
      <AddBoardModal
        isOpen={addBoardModalOpen}
        onClose={closeAddBoardModal}
        onSubmit={addBoard}
      />
      <BoardSettingsModal
        board={openedBoard}
        onSubmit={updateBoard}
        isOpen={boardSettingsModal}
        onClose={closeBoardSettingsModal}
      />
    </div>
  );
};

export default Boards;
