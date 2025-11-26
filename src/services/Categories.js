import AbstractFetch from './AbstractFetch';
import { SERVER_HOST } from '../constants';

export default class CategoryService extends AbstractFetch {
  constructor() {
    super();
    this.path = `${SERVER_HOST}/category`;
  }

  getUserCategories() {
    return this.get(`${this.path}/`);
  }

  deleteCategory(id) {
    return this.delete(`${this.path}/`, { id });
  }

  addCategory(body) {
    return this.post(`${this.path}/`, body);
  }
}
