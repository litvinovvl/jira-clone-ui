import React from 'react';
import {
  Button, Grid,
} from '@material-ui/core';
import { FormikProvider, useFormik } from 'formik';
import * as Yup from 'yup';

import BaseModal from '../BaseModal';
import FormFieldsRenderer from '../FormFieldsRenderer/FormFieldsRenderer';

const AddCommentModal = ({
  comment = {}, isOpen, onClose, onSubmit,
}) => {
  if (!isOpen) {
    return null;
  }

  const initialValues = {
    comment: comment ? comment.comment : '',
  };

  const validationSchema = Yup.object({
    comment: Yup
      .string()
      .required('This field is required'),
  });

  const addCommentFormProps = {
    comment: {
      name: 'comment',
      label: 'Message',
      multiline: true,
      rows: 3,
    },
  };

  const formik = useFormik({ initialValues, validationSchema, onSubmit });

  const content = (
    <FormikProvider value={formik}>
      <Grid direction="column" container>
        <FormFieldsRenderer formProps={addCommentFormProps} />
      </Grid>
    </FormikProvider>
  );

  const actions = (
    <Button
      color="secondary"
      onClick={formik.handleSubmit}
      disabled={!(formik.dirty && formik.isValid)}
    >
      {comment ? 'Update' : 'Add'}
    </Button>
  );

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title={comment ? 'Edit comment' : 'Add new comment'}
      content={content}
      actions={actions}
    />
  );
};

export default AddCommentModal;
