import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Button,
  Grid,
  LinearProgress,
  List,
  ListItem,
  ListSubheader,
  ListItemText,
  ListItemIcon,
  Paper,
  ListItemSecondaryAction,
  Avatar,
  Badge,
  IconButton,
  Typography,
  TextField,
  Select,
  FormControl,
  InputLabel,
  MenuItem,
  Drawer,
} from '@material-ui/core';
import TextsmsOutlinedIcon from '@material-ui/icons/TextsmsOutlined';
import { Alert } from '@material-ui/lab';
import { Settings as SettingsIcon } from '@material-ui/icons';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';

import TaskDetailsModal from '../TaskDetailsModal';
import Comments from '../Comments';
import AddSprintModal from '../AddSprintModal';
import ProjectsService from '../../services/Projects';
import { useUserContext } from '../../contexts/userContext';

import useStyles from './styles';

const Backlog = () => {
  const { user: { user: currentUser } } = useUserContext();
  const [project, setProject] = useState(null);
  const [board, setBoard] = useState(null);
  const [sprints, setSprints] = useState(null);
  const [tasks, setTasks] = useState(null);
  const [users, setUsers] = useState(null);
  const [isAddTaskModalOpened, setIsAddTaskModalOpened] = useState(false);
  const [openedTask, setOpenedTask] = useState(null);
  const [isSprintModalOpened, setIsAddSprintModalOpened] = useState(false);
  const [openedSprint, setOpenedSprint] = useState(null);
  const [commentsOpened, setCommentsOpened] = useState(false);
  const [assigneeFilter, setAssigneeFilter] = useState('');
  const [search, setSearch] = useState('');
  const { projectId, boardId } = useParams();
  const projectsService = new ProjectsService();
  const classes = useStyles();

  useEffect(async () => {
    const [
      fetchedProject, fetchedBoard, fetchedSprints, fetchedTasks, fetchedUsers,
    ] = await Promise.all([
      projectsService.getProject(projectId),
      projectsService.getBoard(projectId, boardId),
      projectsService.getSprints(projectId, boardId),
      projectsService.getTasks(projectId, boardId),
      projectsService.getUsers(projectId),
    ]);

    const sortedSprints = fetchedSprints.map(
      (sprint) => (
        { ...sprint, tasks: fetchedTasks.filter((task) => task.sprint_id === sprint.id) }
      ),
    );
    sortedSprints.push({ tasks: fetchedTasks.filter((task) => !task.sprint_id) });

    setProject(fetchedProject);
    setBoard(fetchedBoard);
    setSprints(sortedSprints);
    setTasks(fetchedTasks);
    setUsers(fetchedUsers);
  }, []);

  if (!(sprints && tasks && users)) {
    return <LinearProgress color="secondary" />;
  }

  const openTaskDetails = (task) => () => {
    setIsAddTaskModalOpened(true);
    setOpenedTask(task);
  };

  const closeTaskDetails = () => {
    setIsAddTaskModalOpened(false);
    setOpenedTask(null);
  };

  const openSprintDetails = (sprint) => () => {
    setIsAddSprintModalOpened(true);
    setOpenedSprint(sprint);
  };

  const closeSprintDetails = () => {
    setIsAddSprintModalOpened(false);
    setOpenedSprint(null);
  };

  const updateTask = async (values) => {
    const enhancedValues = {
      ...values,
      sprint_id: values.sprint,
      user_id: values.assignee.id,
      status_id: values.status.id,
      id: openedTask.id,
    };
    delete enhancedValues.status;
    delete enhancedValues.assignee;
    delete enhancedValues.sprint;
    const res = await projectsService.updateTask(projectId, boardId, openedTask.id, enhancedValues);

    const newTasks = tasks.map((task) => (task.id === res.id ? res : task));

    const sortedSprints = sprints.filter((sprint) => sprint.id).map(
      (sprint) => (
        { ...sprint, tasks: newTasks.filter((task) => task.sprint_id === sprint.id) }
      ),
    );
    sortedSprints.push({ tasks: newTasks.filter((task) => !task.sprint_id) });

    setTasks(newTasks);
    setSprints(sortedSprints);
    closeTaskDetails();
  };

  const addTask = async (values) => {
    const enhancedValues = {
      ...values,
      sprint_id: values.sprint || null,
      user_id: values.assignee.id,
      status_id: values.status.id,
      key: project.key,
    };
    delete enhancedValues.status;
    delete enhancedValues.assignee;
    delete enhancedValues.sprint;
    const res = await projectsService.addTask(projectId, boardId, enhancedValues);

    const newTasks = [...tasks, res];

    const sortedSprints = sprints.filter((sprint) => sprint.id).map(
      (sprint) => (
        { ...sprint, tasks: newTasks.filter((task) => task.sprint_id === sprint.id) }
      ),
    );
    sortedSprints.push({ tasks: newTasks.filter((task) => !task.sprint_id) });

    setTasks(newTasks);
    setSprints(sortedSprints);
    closeTaskDetails();
  };

  const updateSprint = async (values) => {
    const res = await projectsService.updateSprint(projectId, boardId, openedSprint.id, values);

    const updatedSprints = sprints.map(
      (sprint) => (sprint.id === res.id ? { ...sprint, ...res } : sprint),
    );

    setSprints(updatedSprints);
    closeSprintDetails();
  };

  const addSprint = async (values) => {
    const res = await projectsService.addSprint(projectId, boardId, values);

    const updatedSprints = [...sprints];
    updatedSprints.splice(updatedSprints.length - 1, 0, { ...res, tasks: [] });

    setSprints(updatedSprints);
    closeSprintDetails();
  };

  const closeSprint = (sprint) => async () => {
    await projectsService.closeSprint(projectId, boardId, sprint.id);

    const updatedSprints = sprints.filter((sprintData) => sprintData.id !== sprint.id);
    const updatedTasks = tasks.map(
      (task) => (task.sprint_id === sprint.id ? { ...task, sprint_id: null } : task),
    );

    const sortedSprints = updatedSprints.filter((sprintData) => sprintData.id).map(
      (sprintData) => (
        { ...sprintData, tasks: updatedTasks.filter((task) => task.sprint_id === sprint.id) }
      ),
    );
    sortedSprints.push({ tasks: updatedTasks.filter((task) => !task.sprint_id) });

    setSprints(sortedSprints);
    setTasks(updatedTasks);
  };

  const onDragEnd = async (result) => {
    const { source, destination, draggableId } = result;

    if (!destination || source.droppableId === destination.droppableId) {
      return;
    }

    const updatedTask = {
      sprint_id: destination.droppableId,
    };
    const res = await projectsService.updateTask(projectId, boardId, draggableId, updatedTask);

    const newTasks = tasks.map((task) => (task.id === res.id ? res : task));

    const sortedSprints = sprints.filter((sprint) => sprint.id).map(
      (sprint) => (
        { ...sprint, tasks: newTasks.filter((task) => task.sprint_id === sprint.id) }
      ),
    );
    sortedSprints.push({ tasks: newTasks.filter((task) => !task.sprint_id) });

    setTasks(newTasks);
    setSprints(sortedSprints);
  };

  const handleAssigneeFilterChange = ({ target: { value } }) => {
    setAssigneeFilter(value);
  };

  const handleSearchChange = ({ target: { value } }) => {
    setSearch(value);
  };

  const renderWarnings = () => (
    <div className={classes.warningsBox}>
      {Boolean(board.settings.sprints && !sprints.some((sprint) => sprint.id)) && (
        <Alert severity="warning">There are no sprints for this board yet</Alert>
      )}
      {Boolean(!tasks.length) && (
        <Alert severity="warning">There are no tasks for this board yet</Alert>
      )}
    </div>
  );

  const openComments = (task) => () => {
    setOpenedTask(task);
    setCommentsOpened(true);
  };

  const closeComments = () => {
    setCommentsOpened(false);
    setOpenedTask(null);
  };

  const renderSprints = () => sprints.map((sprint) => (
    <Paper elevation={3} className={classes.sprintWrapper} key={sprint.id}>
      <Droppable key={sprint.id} droppableId={sprint.id ? sprint.id.toString() : 'tasksWOSprint'}>
        {(provided) => (
          <List
            ref={provided.innerRef}
            {...provided.droppableProps}
            subheader={(
              <ListSubheader className={classes.sprintHeader}>
                {sprint.name || 'Tasks without sprint'}
                {sprint.name
                  && project.users.find((user) => user.id === currentUser.id).role_id === 1
                  && (
                    <IconButton className={classes.editSprintBtn} size="small" onClick={openSprintDetails(sprint)}>
                      <SettingsIcon fontSize="small" />
                    </IconButton>
                  )}
                {sprint.is_active
                  && project.users.find((user) => user.id === currentUser.id).role_id === 1
                  && (
                    <Button
                      className={classes.closeSprintBtn}
                      onClick={closeSprint(sprint)}
                      color="secondary"
                      size="small"
                    >
                      Close sprint
                    </Button>
                  )}
              </ListSubheader>
            )}
            className={classes.root}
          >
            {sprint.tasks.length ? sprint.tasks
              .filter((task) => (
                (task.title.toLowerCase().includes(search.toLowerCase())
                || task.id.toLowerCase().includes(search.toLowerCase()))
                && (assigneeFilter ? task.assignee.id === assigneeFilter.id : true)
              ))
              .map((task, taskIdx) => (
                <Draggable
                  key={task.id}
                  draggableId={task.id}
                  index={taskIdx}
                >
                  {(provided1) => (
                    <ListItem
                      divider
                      button
                      className={classes.listItem}
                      onClick={openTaskDetails(task)}
                      key={task.id}
                      ref={provided1.innerRef}
                      {...provided1.draggableProps}
                      {...provided1.dragHandleProps}
                    >
                      <ListItemIcon><ListItemText secondary={task.id} /></ListItemIcon>
                      <ListItemText primary={task.title} />
                      <ListItemSecondaryAction className={classes.taskInfo}>
                        <IconButton onClick={openComments(task)}>
                          <TextsmsOutlinedIcon />
                        </IconButton>
                        <Avatar
                          src={users.find((user) => user.id === task.user_id).avatar}
                          className={classes.avatar}
                        />
                        <Badge badgeContent={task.estimation} color="secondary" className={classes.badge} />
                      </ListItemSecondaryAction>
                    </ListItem>
                  )}
                </Draggable>
              )) : (
                <Typography align="center" variant="subtitle2">
                  There are no tasks for this sprint yet
                </Typography>
            )}
            {provided.placeholder}
          </List>
        )}
      </Droppable>
    </Paper>
  ));

  return (
    <>
      <Grid container direction="column">
        <div className={classes.actionsWrapper}>
          <FormControl className={classes.formControl} size="small">
            <InputLabel>Assignee</InputLabel>
            <Select
              label="Assignee"
              variant="outlined"
              value={assigneeFilter}
              onChange={handleAssigneeFilterChange}
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              {users.map((user) => (
                <MenuItem value={user}>{user.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            size="small"
            variant="outlined"
            placeholder="Search tasks"
            value={search}
            onChange={handleSearchChange}
          />
          {project.users.find((user) => user.id === currentUser.id).role_id === 1 && (
            <Button
              color="primary"
              variant="contained"
              onClick={openSprintDetails(null)}
              disabled={!board.settings.sprints}
            >
              Create Sprint
            </Button>
          )}
          {project.users.find((user) => user.id === currentUser.id).role_id !== 3 && (
            <Button
              color="secondary"
              variant="contained"
              onClick={openTaskDetails(null)}
            >
              Create Task
            </Button>
          )}
        </div>
        {renderWarnings()}
        <DragDropContext onDragEnd={onDragEnd}>
          {renderSprints()}
        </DragDropContext>
      </Grid>
      <TaskDetailsModal
        sprints={sprints}
        task={openedTask || {}}
        users={users}
        settings={board.settings}
        onSubmit={openedTask ? updateTask : addTask}
        statuses={board.statuses}
        isOpen={isAddTaskModalOpened}
        onClose={closeTaskDetails}
      />
      <AddSprintModal
        sprints={sprints}
        sprint={openedSprint || {}}
        users={users}
        settings={board.settings}
        onSubmit={openedSprint ? updateSprint : addSprint}
        statuses={board.statuses}
        isOpen={isSprintModalOpened}
        onClose={closeSprintDetails}
      />
      <Drawer anchor="right" open={commentsOpened} onClose={closeComments}>
        <Comments
          project={project}
          board={board}
          task={openedTask}
          users={users}
        />
      </Drawer>
    </>
  );
};

export default Backlog;
