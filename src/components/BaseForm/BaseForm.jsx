import React from 'react';
import {
  Typography, Button,
} from '@material-ui/core';
import { useFormik, FormikProvider } from 'formik';

import FormFieldsRenderer from '../FormFieldsRenderer/FormFieldsRenderer';

import './styles.css';

export const BaseForm = ({
  getFormProps, onSubmit, titles, initialValues, validationSchema,
}) => {
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });
  const formProps = getFormProps();

  return (
    <FormikProvider value={formik}>
      <Typography variant="h4" align="center" className="form-title">{titles.formTitle}</Typography>
      <div className="card-form">
        <FormFieldsRenderer formProps={formProps} />
        <div className="controlls">
          <Button
            variant="contained"
            color="primary"
            onClick={formik.submitForm}
            disabled={!(formik.dirty && formik.isValid)}
          >
            {titles.buttonTitle}
          </Button>
          <p>{titles.tooltipTitle}</p>
        </div>
      </div>
    </FormikProvider>
  );
};

export default BaseForm;
