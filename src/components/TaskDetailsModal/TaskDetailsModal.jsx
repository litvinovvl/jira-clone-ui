import React from 'react';
import { Grid, MenuItem, Button } from '@material-ui/core';
import { useFormik, FormikProvider } from 'formik';
import * as Yup from 'yup';

import BaseModal from '../BaseModal';
import FormFieldsRenderer from '../FormFieldsRenderer';

const TaskDetailsModal = ({
  task = {}, settings, sprints = [], users = [], statuses, onSubmit, isOpen, onClose,
}) => {
  if (!isOpen) {
    return null;
  }

  const initialValues = {
    assignee: task.assignee || { name: '' },
    title: task.title || '',
    description: task.description || '',
    status: task.status ? statuses.find((col) => col.name === task.status.name) : '',
    estimation: task.estimation || '',
    priority: task.priority || '',
    sprint: task.sprint_id || '',
  };

  const validationSchema = Yup.object({
    assignee: Yup.object().required(),
    title: Yup.string().required(),
    description: Yup.string().required(),
    status: Yup.object().required(),
    estimation: Yup.number().required(),
    priority: Yup.string().required(),
    sprint: Yup.number(),
  });

  const formik = useFormik({ initialValues, validationSchema, onSubmit });

  const addTaskProps = {
    assignee: {
      label: 'Assignee',
      name: 'assignee',
      type: 'combobox',
      options: users,
      getOptionSelected: (option, value) => option.name === value.name,
      getOptionLabel: (option) => option.name || '',
      renderOption: (option) => option.name || '',
    },
    title: {
      label: 'Title',
      name: 'title',
    },
    description: {
      label: 'Description',
      name: 'description',
      multiline: true,
      rows: 3,
    },
    status: {
      label: 'Status',
      name: 'status',
      type: 'select',
      options: statuses.map((option) => (
        <MenuItem key={option.name} value={option}>
          {option.name}
        </MenuItem>
      )),
    },
    estimation: {
      label: `Estimation (${settings.estimationMeasure})`,
      name: 'estimation',
      type: 'number',
    },
    priority: {
      label: 'Priority',
      name: 'priority',
      type: 'select',
      options: ['LOW', 'MEDIUM', 'HIGH'].map((option) => (
        <MenuItem key={option} value={option}>
          {option}
        </MenuItem>
      )),
    },
    sprint: {
      label: 'Sprint',
      name: 'sprint',
      type: 'select',
      options: sprints.map((option) => (
        <MenuItem key={option.id} value={option.id}>
          {option.name}
        </MenuItem>
      )),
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
      {task ? 'Save' : 'Add'}
    </Button>
  );

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      title={task.id || 'Add new task'}
      content={content}
      actions={actions}
    />
  );
};

export default TaskDetailsModal;
