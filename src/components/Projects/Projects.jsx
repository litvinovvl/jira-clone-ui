import React, { useEffect, useState } from 'react';
import { useHistory, generatePath } from 'react-router-dom';
import {
  IconButton,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Avatar,
  ListItemSecondaryAction,
  Grid,
  Button,
} from '@material-ui/core';
import { Settings as SettingsIcon } from '@material-ui/icons';
import { Alert } from '@material-ui/lab';

import ProjectsService from '../../services/Projects';
import UsersService from '../../services/Users';
import AddProjectModal from '../AddProjectModal';
import ProjectSettingsModal from '../ProjectSettingsModal';
import { useUserContext } from '../../contexts/userContext';
import { BOARDS_VIEW } from '../../routes';

import useStyles from './styles';

const Projects = () => {
  const { user: { user: currentUser } } = useUserContext();
  const [projects, setProjects] = useState(null);
  const [users, setUsers] = useState(null);
  const [roles, setRoles] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [addProjectOpen, setAddProjectOpen] = useState(false);
  const [openedProject, setOpenedProject] = useState(null);
  const [projectSettingsModal, setProjectSettingsModal] = useState(false);
  const history = useHistory();
  const classes = useStyles();
  const projectsService = new ProjectsService();
  const usersService = new UsersService();

  useEffect(async () => {
    const [{ results }, fetchedUsers, fetchedRoles] = await Promise.all([
      projectsService.getUserProjects(),
      usersService.search({ email: '' }),
      projectsService.getUserRoles(),
    ]);
    setUsers(fetchedUsers);
    setProjects(results);
    setRoles(fetchedRoles);
    setIsLoading(false);
  }, []);

  const openProjectSettingsModal = (project) => {
    setOpenedProject(project);
    setProjectSettingsModal(true);
  };

  const closeProjectSettingsModal = () => {
    setProjectSettingsModal(false);
    setOpenedProject(null);
  };

  const handleProjectSettingsClick = (project) => () => {
    openProjectSettingsModal(project);
  };

  const openAddProjectModal = () => setAddProjectOpen(true);

  const closeAddProjectModal = () => setAddProjectOpen(false);

  const addProject = async (values) => {
    await projectsService.addProject({ ...values, key: values.key.toUpperCase() });
    const { results } = await projectsService.getUserProjects();
    setProjects(results);
    closeAddProjectModal();
  };

  if (isLoading) {
    return <LinearProgress color="secondary" />;
  }

  const openProject = (id) => () => {
    history.push(generatePath(BOARDS_VIEW.path, { projectId: id }));
  };

  const updateProject = async (values) => {
    const filteredValues = {
      ...values,
      users: values.users.filter((value) => Object.keys(value).length),
    };

    const usersToAdd = filteredValues.users.filter(
      (user) => !openedProject.users.find((oldUSer) => oldUSer.id === user.id),
    );
    const usersToDelete = openedProject.users.filter(
      (oldUSer) => !filteredValues.users.find((newUser) => (oldUSer.id === newUser.id)),
    );
    const usersToUpdate = filteredValues.users.filter(
      (user) => (
        user.role_id !== (
          openedProject.users.find((oldUSer) => oldUSer.id === user.id)
          && openedProject.users.find((oldUSer) => oldUSer.id === user.id).role_id
        )
      ),
    );

    await Promise.all(
      usersToAdd.map((newUser) => projectsService.addUser(openedProject.id, newUser)),
    );
    await Promise.all(
      usersToDelete.map((user) => projectsService.deleteUser(openedProject.id, user)),
    );
    await Promise.all(
      usersToUpdate.map((user) => projectsService.updateUser(openedProject.id, user)),
    );
    await projectsService.updateProject(openedProject.id, { name: values.name });
    const { results } = await projectsService.getUserProjects();

    setProjects(results);
    closeProjectSettingsModal();
  };

  return (
    <div className={classes.wrapper}>
      <div className={classes.actionBtns}>
        <Button variant="contained" color="secondary" onClick={openAddProjectModal}>Add project</Button>
      </div>
      {!projects.length ? (
        <div className={classes.warningWrapper}>
          <Alert severity="info">There are no projects yet</Alert>
        </div>
      ) : (
        <Grid>
          <List>
            {projects.map((project) => (
              <ListItem key={project.key} onClick={openProject(project.id)} button divider dense>
                <Avatar
                  className={classes.projectLogo}
                  alt="Logo"
                  src={
                    project.logo
                    || '/Users/langnar/projects/university/ignis/client/src/assets/images/house.png'
                  }
                />
                <ListItemText secondary={project.key} classes={{ root: classes.code }} />
                <ListItemText primary={project.name} />
                {project.users.find((user) => user.id === currentUser.id).role_id === 1 && (
                  <ListItemSecondaryAction>
                    <IconButton onClick={handleProjectSettingsClick(project)}>
                      <SettingsIcon />
                    </IconButton>
                  </ListItemSecondaryAction>
                )}

              </ListItem>
            ))}
          </List>
        </Grid>
      )}
      <AddProjectModal
        isOpen={addProjectOpen}
        onClose={closeAddProjectModal}
        onSubmit={addProject}
      />
      <ProjectSettingsModal
        isOpen={projectSettingsModal}
        onClose={closeProjectSettingsModal}
        onSubmit={updateProject}
        project={openedProject}
        users={users}
        roles={roles}
      />
    </div>
  );
};

export default Projects;
