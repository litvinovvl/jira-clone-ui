export default class AbstractFetch {
  constructor() {
    this.headers = {
      'Content-Type': 'application/json',
    };
  }

  _fetch(path, method, body, customHeaders = {}) {
    return fetch(path, {
      headers: { ...this.headers, ...customHeaders },
      withCredentials: true,
      credentials: 'include',
      method,
      body: JSON.stringify(body),
    })
      .then(async (response) => {
        const res = await response.json();
        if (!response.ok) {
          throw new Error(res.message);
        }
        return res;
      })
      .catch((e) => {
        throw e;
      });
  }

  get(path) {
    return this._fetch(path, 'GET');
  }

  post(path, body = {}, customHeaders) {
    return this._fetch(path, 'POST', body, customHeaders);
  }

  delete(path, body) {
    return this._fetch(path, 'DELETE', body);
  }

  patch(path, body) {
    return this._fetch(path, 'PATCH', body);
  }

  // eslint-disable-next-line class-methods-use-this
  postFormData(path, body) {
    return fetch(path, {
      withCredentials: true,
      credentials: 'include',
      method: 'POST',
      body,
    })
      .then(async (response) => {
        const res = await response.json();
        if (!response.ok) {
          throw new Error(res.message);
        }
        return res;
      })
      .catch((e) => {
        throw e;
      });
  }
}
