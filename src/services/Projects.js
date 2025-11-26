import AbstractFetch from './AbstractFetch';
import { SERVER_HOST } from '../constants';

export default class ProjectsService extends AbstractFetch {
  constructor() {
    super();
    this.path = `${SERVER_HOST}/projects`;
  }

  getUserProjects() {
    return this.get(`${this.path}/`);
  }

  getUserRoles() {
    return this.get(`${this.path}/roles`);
  }

  getProject(projectId) {
    return this.get(`${this.path}/${projectId}`);
  }

  updateProject(projectId, values) {
    return this.patch(`${this.path}/${projectId}`, values);
  }

  getBoards(projectId) {
    return this.get(`${this.path}/${projectId}/boards/`);
  }

  getBoard(projectId, boardId) {
    return this.get(`${this.path}/${projectId}/boards/${boardId}`);
  }

  updateBoard(projectId, boardId, values) {
    return this.patch(`${this.path}/${projectId}/boards/${boardId}`, values);
  }

  addBoard(projectId, values) {
    return this.post(`${this.path}/${projectId}/boards/`, values);
  }

  getTasks(projectId, boardId) {
    return this.get(`${this.path}/${projectId}/boards/${boardId}/tasks`);
  }

  getActiveTasks(projectId, boardId) {
    return this.get(`${this.path}/${projectId}/boards/${boardId}/tasks?isActive=true`);
  }

  addTask(projectId, boardId, values) {
    return this.post(`${this.path}/${projectId}/boards/${boardId}/tasks`, values);
  }

  updateTask(projectId, boardId, taskId, values) {
    return this.patch(`${this.path}/${projectId}/boards/${boardId}/tasks/${taskId}`, values);
  }

  getSprints(projectId, boardId) {
    return this.get(`${this.path}/${projectId}/boards/${boardId}/sprints`);
  }

  addSprint(projectId, boardId, values) {
    return this.post(`${this.path}/${projectId}/boards/${boardId}/sprints`, values);
  }

  updateSprint(projectId, boardId, sprintId, values) {
    return this.patch(`${this.path}/${projectId}/boards/${boardId}/sprints/${sprintId}`, values);
  }

  closeSprint(projectId, boardId, sprintId) {
    return this.patch(`${this.path}/${projectId}/boards/${boardId}/sprints/${sprintId}/close`);
  }

  getUsers(projectId) {
    return this.get(`${this.path}/${projectId}/users`);
  }

  addProject(values) {
    const formData = new FormData();
    formData.append('key', values.key);
    formData.append('name', values.name);
    formData.append('logo', values.logo);

    return this.postFormData(`${this.path}/`, formData);
  }

  addUser(projectKey, values) {
    return this.patch(`${this.path}/${projectKey}/users`, { user_id: values.id, role_id: values.role_id });
  }

  updateUser(projectKey, values) {
    return this.patch(`${this.path}/${projectKey}/users/${values.id}`, { role_id: values.role_id });
  }

  deleteUser(projectKey, values) {
    return this.delete(`${this.path}/${projectKey}/users/${values.id}`);
  }

  getComments(projectKey, boardId, taskId) {
    return this.get(`${this.path}/${projectKey}/boards/${boardId}/tasks/${taskId}/comments`);
  }

  addComment(projectKey, boardId, taskId, values) {
    return this.post(`${this.path}/${projectKey}/boards/${boardId}/tasks/${taskId}/comments`, values);
  }

  updateComment(projectKey, boardId, taskId, commentId, values) {
    return this.patch(`${this.path}/${projectKey}/boards/${boardId}/tasks/${taskId}/comments/${commentId}`, values);
  }
}
