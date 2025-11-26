import React from 'react';
import {
  Grid, Button, TextField, MenuItem, Divider, Typography,
} from '@material-ui/core';
import {
  FormikProvider, Form, Field, useFormik, FieldArray,
} from 'formik';
import { Autocomplete } from '@material-ui/lab';
import * as Yup from 'yup';

import BaseModal from '../BaseModal';
import { useUserContext } from '../../contexts/userContext';

import useStyles from './styles';

const ProjectSettingsModal = ({
  project = {}, onSubmit, isOpen, onClose, users, roles,
}) => {
  if (!isOpen) {
    return null;
  }
  const { user: { user: currentUser } } = useUserContext();
  const classes = useStyles();

  const initialValues = {
    name: project.name || '',
    users: project.users || [],
  };

  const validationSchema = Yup.object({
    name: Yup.string().required(),
    users: Yup.array(),
  });

  const formik = useFormik({ initialValues, validationSchema, onSubmit });

  const content = (
    <FormikProvider value={formik}>
      <Grid direction="column" container>
        <Form>
          <Field name="name">
            {({
              field,
              meta,
            }) => (
              <TextField
                label="Name"
                fullWidth
                error={Boolean(meta.touched && meta.error)}
                {...field}
                helperText={Boolean(meta.touched && meta.error) && meta.error}
              />
            )}
          </Field>
          <FieldArray
            name="users"
            render={(arrayHelpers) => (
              <div className={classes.usersWrapper}>
                <Typography variant="subtitle1">Users</Typography>
                {formik.values.users.length > 0 ? (
                  <>
                    {formik.values.users.map((user, index) => (
                      <Grid
                        container
                        alignItems="center"
                        key={user ? user.id : '99999'}
                        className={classes.addUserContainer}
                      >
                        <Field name={`users[${index}]`}>
                          {({
                            field,
                            meta,
                          }) => (
                            <Autocomplete
                              disabled={user && user.id === currentUser.id}
                              options={
                                users.filter((userOption) => !formik.values.users.some(
                                  (enteredUser) => (enteredUser.id === userOption.id),
                                ))
                              }
                              fullWidth
                              renderOption={(option) => option.email}
                              getOptionSelected={
                                (option, currentValue) => option.email === currentValue.email
                              }
                              getOptionLabel={(option) => option.email}
                              error={Boolean(meta.touched && meta.error)}
                              {...field}
                              onChange={(_, value) => {
                                formik.setFieldValue(`users[${index}]`, { ...formik.values.users[index], ...value });
                              }}
                              helperText={Boolean(meta.touched && meta.error) && meta.error}
                              renderInput={(params) => <TextField {...params} label="Username" />}
                            />
                          )}
                        </Field>
                        <Field name={`users[${index}].role_id`}>
                          {({
                            field,
                          }) => (
                            <TextField
                              disabled={user && user.id === currentUser.id}
                              select
                              fullWidth
                              label="User role"
                              {...field}
                              value={
                                roles.find((role) => role.id === formik.values.users[index].role_id)
                              }
                              onChange={({ target: { value } }) => {
                                formik.setFieldValue(`users[${index}].role_id`, value.id);
                              }}
                            >
                              {roles.map((option) => (
                                <MenuItem key={option.name} value={option}>
                                  {option.name}
                                </MenuItem>
                              ))}
                            </TextField>
                          )}
                        </Field>
                        <Button
                          disabled={user && user.id === currentUser.id}
                          size="small"
                          variant="contained"
                          color="secondary"
                          onClick={() => arrayHelpers.remove(index)}
                        >
                          Remove
                        </Button>
                        <Divider />
                      </Grid>
                    ))}
                    <Button
                      size="small"
                      variant="contained"
                      color="primary"
                      className={classes.addUserBtn}
                      onClick={() => arrayHelpers.push({ role_id: 2 })}
                    >
                      Add user
                    </Button>
                  </>
                ) : (
                  <Button
                    size="small"
                    variant="contained"
                    color="primary"
                    onClick={() => arrayHelpers.push({})}
                  >
                    Add user
                  </Button>
                )}
              </div>
            )}
          />
        </Form>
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
      title={`Edit ${project.name}`}
      content={content}
      actions={actions}
    />
  );
};

export default ProjectSettingsModal;
