import React from 'react';
import { Card } from '@material-ui/core';
import { useHistory } from 'react-router';
import BaseForm from '../BaseForm';
import withRemoteConnection from '../HOC/withRemoteConnection';
import AuthService from '../../services/Auth';
import {
  validationSchema, initialValues, getLoginFormProps, getLoginTitles,
} from './helpers';
import { useUserContext } from '../../contexts/userContext';
import { MAIN_VIEW, SIGNUP_VIEW } from '../../routes';

import useStyles from './styles';

const Login = withRemoteConnection(({ performRemoteAction }) => {
  const { login } = useUserContext();
  const history = useHistory();
  const classes = useStyles();

  const auth = async (values) => {
    const authService = new AuthService();
    const user = await authService.login(values);
    login(user);
    history.push(MAIN_VIEW.path);
  };

  const handleLogin = (values) => {
    performRemoteAction(auth.bind(null, values));
  };

  const goToSignup = () => {
    history.push(SIGNUP_VIEW.path);
  };

  const loginTitles = getLoginTitles(goToSignup);

  return (
    <div className={classes.layout}>
      <Card className={classes.formWrapper}>
        <BaseForm
          titles={loginTitles}
          onSubmit={handleLogin}
          getFormProps={getLoginFormProps}
          initialValues={initialValues}
          validationSchema={validationSchema}
        />
      </Card>
    </div>
  );
});

export default Login;
