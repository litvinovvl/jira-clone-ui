import React from 'react';
import LuxonUtils from '@material-ui/pickers/adapter/luxon';
import { LocalizationProvider } from '@material-ui/pickers';
import {
  BrowserRouter as Router,
  Switch,
  Route,
} from 'react-router-dom';

import SecureRoute from './components/SecureRoute/SecureRoute';
import { UserContextContainer } from './contexts/userContext';
import { COMMON_VIEWS, SECURE_VIEWS } from './routes';

function App() {
  return (
    <LocalizationProvider dateAdapter={LuxonUtils}>
      <UserContextContainer>
        <Router>
          <Switch>
            {COMMON_VIEWS.map((view) => (
              <Route key={view.path} path={view.path} component={view.component} exact />
            ))}
            {SECURE_VIEWS.map((view) => (
              <SecureRoute key={view.path} path={view.path} component={view.component} />
            ))}
          </Switch>
        </Router>
      </UserContextContainer>
    </LocalizationProvider>
  );
}

export default App;
