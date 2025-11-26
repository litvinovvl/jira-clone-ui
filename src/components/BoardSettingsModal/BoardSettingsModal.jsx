import React from 'react';
import { Grid, Button } from '@material-ui/core';
import { useFormik, FormikProvider } from 'formik';
import * as Yup from 'yup';

import FormFieldsRenderer from '../FormFieldsRenderer';
import BaseModal from '../BaseModal';

const BoardSettingsModal = ({
  board = {}, onSubmit, isOpen, onClose,
}) => {
  if (!isOpen) {
    return null;
  }

  const initialValues = {
    name: board.name || '',
  };

  const validationSchema = Yup.object({
    name: Yup.string().required(),
  });

  const formik = useFormik({ initialValues, validationSchema, onSubmit });

  const boardSettingsProps = {
    name: {
      label: 'Name',
      name: 'name',
    },
  };

  const content = (
    <FormikProvider value={formik}>
      <Grid direction="column" container>
        <FormFieldsRenderer formProps={boardSettingsProps} />
      </Grid>
    </FormikProvider>
  );

  const actions = (
    <Button
      color="secondary"
      onClick={formik.handleSubmit}
      disabled={!(formik.dirty && formik.isValid)}
    >
      Save
    </Button>
  );

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title={`Edit ${board.name}`}
      content={content}
      actions={actions}
    />
  );
};

export default BoardSettingsModal;
