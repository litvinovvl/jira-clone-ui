/* eslint-disable no-unused-vars */
import React from 'react';
import { useHistory } from 'react-router';
import { Card } from '@material-ui/core';

import AuthService from '../../services/Auth';
import withRemoteConnection from '../HOC/withRemoteConnection';
import BaseForm from '../BaseForm';
import {
  initialValues, validationSchema, getRegistrationFormProps, getRegistrationTitles,
} from './helpers';
import { LOGIN_VIEW } from '../../routes';

import useStyles from './styles';

const Registration = withRemoteConnection(({ performRemoteAction }) => {
  const history = useHistory();
  const classes = useStyles();

  const goToLogin = () => {
    history.push(LOGIN_VIEW.path);
  };

  const auth = async (values) => {
    const authService = new AuthService();
    const user = await authService.registrate(values);
    if (user) {
      goToLogin();
    }
  };

  const handleRegistration = (values) => {
    performRemoteAction(auth.bind(null, values));
  };

  const registrationTitles = getRegistrationTitles(goToLogin);

  return (
    <div className={classes.layout}>
      <Card className={classes.formWrapper}>
        <BaseForm
          titles={registrationTitles}
          onSubmit={handleRegistration}
          getFormProps={getRegistrationFormProps}
          initialValues={initialValues}
          validationSchema={validationSchema}
        />
      </Card>
    </div>
  );
});

export default Registration;
