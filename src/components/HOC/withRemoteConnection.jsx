import React, { useState } from 'react';
import { Alert, AlertTitle } from '@material-ui/lab';
import { Slide } from '@material-ui/core';
import './style.css';

const withRemoteConnection = (Component) => (props) => {
  const [error, setError] = useState(null);
  const performRemoteAction = async (action) => {
    try {
      await action();
    } catch (e) {
      setError(e);
      setTimeout(() => {
        setError(null);
      }, 3000);
    }
  };

  return (
    <>
      <Component {...props} performRemoteAction={performRemoteAction} />
      <Slide direction="left" in={!!error} mountOnEnter unmountOnExit>
        <Alert severity="error" className="error-alert">
          <AlertTitle>Error</AlertTitle>
          {error && error.message }
        </Alert>
      </Slide>
    </>
  );
};

export default withRemoteConnection;
