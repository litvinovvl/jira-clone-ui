import React from 'react';
import {
  Grid, Button, MenuItem,
} from '@material-ui/core';
import { createFilterOptions } from '@material-ui/lab/Autocomplete';
import { FormikProvider, useFormik } from 'formik';
import * as Yup from 'yup';

import FormFieldsRenderer from '../FormFieldsRenderer';
import BaseModal from '../BaseModal';

const filter = createFilterOptions();

const AddBoardModal = ({ isOpen, onClose, onSubmit }) => {
  if (!isOpen) {
    return null;
  }

  const initialValues = {
    name: '',
    sprints: false,
    estimationMeasure: 'sp',
    statuses: ['TO DO', 'IN PROGRESS', 'DONE'],
  };

  const validationSchema = Yup.object({
    name: Yup
      .string()
      .required('This field is required'),
    sprints: Yup
      .bool()
      .required('This field is required'),
    estimationMeasure: Yup
      .string()
      .required('This field is required'),
    statuses: Yup
      .array()
      .min(3)
      .required(),
  });

  const addBoardFormProps = {
    name: {
      name: 'name',
      label: 'Name',
    },
    sprints: {
      name: 'sprints',
      label: 'Sprints',
      type: 'checkbox',
    },
    estimationMeasure: {
      name: 'estimationMeasure',
      label: 'Estimation Measure',
      type: 'select',
      options: ['sp', 'h'].map((option) => (
        <MenuItem key={option} value={option}>
          {option}
        </MenuItem>
      )),
    },
    statuses: {
      name: 'statuses',
      label: 'Statuses',
      type: 'combobox',
      multiple: true,
      freeSolo: true,
      filterOptions: (options, params) => {
        const filtered = filter(options, params);

        // Suggest the creation of a new value
        if (params.inputValue !== '') {
          filtered.push(params.inputValue);
        }

        return filtered;
      },
      options: ['TO DO', 'IN PROGRESS', 'DONE'],
      renderOption: (option) => option,
    },
  };

  const formik = useFormik({ initialValues, validationSchema, onSubmit });

  const content = (
    <FormikProvider value={formik}>
      <Grid direction="column" container>
        <FormFieldsRenderer formProps={addBoardFormProps} />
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
      title="Create new Board"
      content={content}
      actions={actions}
    />
  );
};

export default AddBoardModal;
