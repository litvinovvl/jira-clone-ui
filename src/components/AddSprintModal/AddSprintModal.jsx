import React from 'react';
import { useFormik, FormikProvider } from 'formik';
import { Button, Grid } from '@material-ui/core';
import * as Yup from 'yup';

import BaseModal from '../BaseModal';
import FormFieldsRenderer from '../FormFieldsRenderer';

const AddSprintModal = ({
  sprint = {}, sprints = [], onSubmit, isOpen, onClose,
}) => {
  if (!isOpen) {
    return null;
  }

  const initialValues = {
    name: sprint.name || '',
    start_date: sprint.start_date ? sprint.start_date.split('T')[0] : '',
    end_date: sprint.end_date ? sprint.end_date.split('T')[0] : '',
    is_active: sprint.is_active || false,
  };

  const validationSchema = Yup.object({
    name: Yup.string().required(),
    start_date: Yup.date().when('end_date',
      (end, yup) => end && yup.max(end, 'Start time cannot be after end time')).required(),
    end_date: Yup.date().when('started',
      (start, yup) => start && yup.min(start, 'End time cannot be before start time')).required(),
    is_active: Yup.boolean().required(),
  });

  const formik = useFormik({ initialValues, validationSchema, onSubmit });

  const addTaskProps = {
    name: {
      label: 'Name',
      name: 'name',
    },
    start_date: {
      label: 'Start date',
      name: 'start_date',
      type: 'date',
      InputLabelProps: { shrink: true },
    },
    end_date: {
      label: 'End date',
      name: 'end_date',
      type: 'date',
      InputLabelProps: { shrink: true },
    },
    is_active: {
      label: 'Is active',
      name: 'is_active',
      type: 'checkbox',
      disabled:
        sprint && !sprint.is_active && Boolean(sprints.find((sprintData) => sprintData.is_active)),
      warning:
        sprint && !sprint.is_active && Boolean(sprints.find((sprintData) => sprintData.is_active))
        && 'You can make sprint active only after you close previous active sprint',
    },
  };

  const content = (
    <FormikProvider value={formik}>
      <Grid direction="column" container>
        <FormFieldsRenderer formProps={addTaskProps} />
      </Grid>
    </FormikProvider>
  );

  const actions = (
    <Button
      color="secondary"
      onClick={formik.handleSubmit}
      disabled={!(formik.dirty && formik.isValid)}
    >
      {sprint ? 'Save' : 'Add'}
    </Button>
  );

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title={sprint.name ? `Edit ${sprint.name}` : 'Add new sprint'}
      content={content}
      actions={actions}
    />
  );
};

export default AddSprintModal;
