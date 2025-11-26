import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Card, Grid, Avatar, Typography, Button, LinearProgress, Drawer, IconButton,
} from '@material-ui/core';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import TextsmsOutlinedIcon from '@material-ui/icons/TextsmsOutlined';

import Comments from '../Comments';
import TaskDetailsModal from '../TaskDetailsModal';
import ProjectsService from '../../services/Projects';

import useStyles from './styles';

const Board = () => {
  const [project, setProject] = useState(null);
  const [board, setBoard] = useState(null);
  const [tasks, setTasks] = useState(null);
  const [users, setUsers] = useState(null);
  const [openedTask, setOpenedTask] = useState(null);
  const [isEditTaskModalOpened, setIsEditTaskModalOpened] = useState(false);
  const [commentsOpened, setCommentsOpened] = useState(false);
  const { projectId, boardId } = useParams();
  const projectsService = new ProjectsService();
  const classes = useStyles();

  useEffect(async () => {
    const [fetchedProject, fetchedBoard, fetchedTasks, fetchedUsers] = await Promise.all([
      projectsService.getProject(projectId),
      projectsService.getBoard(projectId, boardId),
      projectsService.getActiveTasks(projectId, boardId),
      projectsService.getUsers(projectId),
    ]);
    setProject(fetchedProject);
    setBoard(fetchedBoard);
    setTasks(fetchedTasks);
    setUsers(fetchedUsers);
  }, []);

  if (!(project && board && tasks)) {
    return <LinearProgress color="secondary" />;
  }

  const sortedTasks = board.statuses.reduce((result, status) => ({
    ...result, [status.name]: tasks.filter((task) => task.status.name === status.name),
  }), {});

  const openTaskDetails = (task) => () => {
    setIsEditTaskModalOpened(true);
    setOpenedTask(task);
  };

  const closeTaskDetails = () => {
    setIsEditTaskModalOpened(false);
    setOpenedTask(null);
  };

  const openAddTaskModal = () => setIsEditTaskModalOpened(true);

  const updateTask = async (values) => {
    const enhancedValues = {
      ...values,
      user_id: 1,
      status_id: values.status.id,
      id: openedTask.id,
    };
    delete enhancedValues.status;
    delete enhancedValues.assignee;
    const res = await projectsService.updateTask(projectId, boardId, openedTask.id, enhancedValues);

    setTasks(tasks.map((task) => (task.id === res.id ? res : task)));
    closeTaskDetails();
  };

  const addTask = async (values) => {
    const enhancedValues = {
      ...values,
      user_id: 1,
      status_id: values.status.id,
      key: project.key,
    };
    delete enhancedValues.status;
    delete enhancedValues.assignee;
    const res = await projectsService.addTask(projectId, boardId, enhancedValues);

    setTasks([...tasks, res]);
    closeTaskDetails();
  };

  const onDragEnd = async (result) => {
    const { source, destination, draggableId } = result;

    if (!destination || source.droppableId === destination.droppableId) {
      return;
    }

    const updatedTask = {
      status_id: board.statuses.find((status) => status.name === destination.droppableId).id,
    };
    const res = await projectsService.updateTask(projectId, boardId, draggableId, updatedTask);

    setTasks(tasks.map((task) => (task.id === res.id ? res : task)));
  };

  const openComments = (task) => (e) => {
    e.stopPropagation();
    setOpenedTask(task);
    setCommentsOpened(true);
  };

  const closeComments = () => {
    setCommentsOpened(false);
    setOpenedTask(null);
  };

  return (
    <Grid container direction="column">
      <div className={classes.actionBtns}>
        <Button variant="contained" color="primary" onClick={openAddTaskModal}>Add Task</Button>
      </div>
      <DragDropContext onDragEnd={onDragEnd}>
        <Grid container wrap="nowrap">
          {board.statuses.map((column) => (
            <Droppable key={column.name} droppableId={column.name}>
              {(provided) => (
                <Grid
                  container
                  className={classes.column}
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                >
                  <Typography variant="subtitle2">{column.name}</Typography>
                  <Grid item xs={12} className={classes.tasks}>
                    {sortedTasks[column.name].map((task, taskIdx) => (
                      <Draggable
                        key={task.id}
                        draggableId={task.id}
                        index={taskIdx}
                      >
                        {(provided1) => (
                          <Card
                            onClick={openTaskDetails(task)}
                            className={classes.card}
                            ref={provided1.innerRef}
                            {...provided1.draggableProps}
                            {...provided1.dragHandleProps}
                          >
                            <Avatar className={classes.userAvatar} alt="Logo" src={task.assignee.avatar} />
                            <Grid container className={classes.cardContent} justify="center">
                              <Typography variant="subtitle2">{task.assignee.name}</Typography>
                              <IconButton
                                onClick={openComments(task)}
                                className={classes.commentIcon}
                              >
                                <TextsmsOutlinedIcon />
                              </IconButton>
                              <Grid container className={classes.taskDescriptionWrapper}>
                                <Grid xs={6} item>
                                  <Typography variant="h5" className={classes.taskTitle}>{task.id}</Typography>
                                  <Typography variant="body2" className={classes.taskDescription}>{task.title}</Typography>
                                </Grid>
                                <Grid xs={3} item className={classes.taskDataTitles}>
                                  <Typography variant="subtitle2">Estimation</Typography>
                                  <Typography variant="subtitle2">Priority</Typography>
                                </Grid>
                                <Grid xs={3} item className={classes.data}>
                                  <Typography variant="subtitle2">{task.estimation}</Typography>
                                  <Typography variant="subtitle2">{task.priority}</Typography>
                                </Grid>
                              </Grid>
                            </Grid>
                          </Card>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </Grid>
                </Grid>
              )}
            </Droppable>
          ))}
        </Grid>
      </DragDropContext>
      <TaskDetailsModal
        task={openedTask || {}}
        users={users}
        settings={board.settings}
        onSubmit={openedTask ? updateTask : addTask}
        statuses={board.statuses}
        isOpen={isEditTaskModalOpened}
        onClose={closeTaskDetails}
      />
      <Drawer anchor="right" open={commentsOpened} onClose={closeComments}>
        <Comments
          project={project}
          board={board}
          task={openedTask}
          users={users}
        />
      </Drawer>
    </Grid>
  );
};

export default Board;
