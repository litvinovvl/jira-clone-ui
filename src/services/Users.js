import AbstractFetch from './AbstractFetch';
import { SERVER_HOST } from '../constants';

export default class UsersService extends AbstractFetch {
  constructor() {
    super();
    this.path = `${SERVER_HOST}/profiles`;
  }

  search(values) {
    return this.get(`${this.path}/search?email=${values.email}`);
  }
}
