import AbstractFetch from './AbstractFetch';
import { SERVER_HOST } from '../constants';

export default class AuthService extends AbstractFetch {
  constructor() {
    super();
    this.path = `${SERVER_HOST}/auth`;
  }

  registrate(values) {
    return this.post(`${this.path}/register`, values);
  }

  login(values) {
    return this.post(`${this.path}/login`, values);
  }

  protected() {
    return this.get(`${this.path}/protected`);
  }

  logout() {
    return this.get(`${this.path}/logout`);
  }
}
