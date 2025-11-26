import AbstractFetch from './AbstractFetch';
import { SERVER_HOST } from '../constants';

export default class CategoryService extends AbstractFetch {
  constructor() {
    super();
    this.path = `${SERVER_HOST}/cards`;
  }

  getUserCards() {
    return this.get(`${this.path}/`);
  }

  deleteCard(id) {
    return this.delete(`${this.path}/`, { id });
  }

  addCard(body) {
    return this.post(`${this.path}/`, body);
  }

  updateCard(body) {
    return this.patch(`${this.path}/`, body);
  }

  getChartData() {
    return this.get(`${this.path}/chart`);
  }

  getChartDataRange(start, end) {
    return this.get(`${this.path}/chart?startDate=${start}&endDate=${end}`);
  }

  getBalance() {
    return this.get(`${this.path}/balance`);
  }
}
