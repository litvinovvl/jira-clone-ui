import React from 'react';
import {
  Button, Grid,
} from '@material-ui/core';
import { FormikProvider, useFormik } from 'formik';

import BaseModal from '../BaseModal';
import FormFieldsRenderer from '../FormFieldsRenderer/FormFieldsRenderer';
import { initialValues, validationSchema, addProjectFormProps } from './helpers';

const AddProjectModal = ({ isOpen, onClose, onSubmit }) => {
  if (!isOpen) {
    return null;
  }

  const formik = useFormik({ initialValues, validationSchema, onSubmit });

  const content = (
    <FormikProvider value={formik}>
      <Grid direction="column" container>
        <FormFieldsRenderer formProps={addProjectFormProps} />
      </Grid>
    </FormikProvider>
  );

  const actions = (
    <Button
      color="secondary"
      onClick={formik.handleSubmit}
      disabled={!(formik.dirty && formik.isValid)}
    >
      Add
    </Button>
  );

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title="Create new Project"
      content={content}
      actions={actions}
    />
  );
};

export default AddProjectModal;
