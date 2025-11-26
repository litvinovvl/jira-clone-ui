import React from 'react';
import { Route, Redirect } from 'react-router-dom';

import { useUserContext } from '../../contexts/userContext';
import { LOGIN_VIEW } from '../../routes';

const SecureRoute = (props) => {
  const {
    component: Component, ...rest
  } = props;
  const { user } = useUserContext();

  return (
    <Route
      {...rest}
      render={(componentProps) => (
        user
          ? <Component {...componentProps} />
          : <Redirect to={LOGIN_VIEW.path} />
      )}
    />
  );
};

export default SecureRoute;
