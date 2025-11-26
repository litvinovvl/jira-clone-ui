import React, { useState } from 'react';
import { useField, useFormikContext } from 'formik';
import {
  TextField, Button, Switch, FormControl, FormLabel, Typography,
} from '@material-ui/core';
import { Autocomplete } from '@material-ui/lab';

const TextFieldWithFormik = ({ name, ...props }) => {
  const [field, meta] = useField(name);
  const hasError = Boolean(meta.touched && meta.error);

  return (
    <TextField error={hasError} {...props} {...field} helperText={hasError && meta.error} />
  );
};

const FileFieldWithFormik = ({ name, label }) => {
  const [btnClicked, setBtnClicked] = useState(false);
  const { setFieldValue } = useFormikContext();
  const [field] = useField(name);

  const handleFileChange = (event) => {
    setFieldValue(name, event.currentTarget.files[0]);
  };

  const handleBtnClick = () => setBtnClicked(true);

  const {
    value = '',
  } = field;

  const toShowError = !value.name && btnClicked;
  return (
    <>
      <TextField
        {...field}
        value={value.name || ''}
        margin="normal"
        label={label}
        error={Boolean(toShowError)}
        helperText={toShowError ? 'logo is required' : undefined}
        fullWidth
        type="text"
        disabled
      />
      <input
        {...field}
        value=""
        onChange={handleFileChange}
        id={name}
        style={{ display: 'none' }}
        type="file"
      />
      <label htmlFor={name}>
        <Button variant="contained" color="primary" component="span" onClick={handleBtnClick}>
          Add Project Logo
        </Button>
      </label>
    </>
  );
};

const SelectFieldWithFormik = ({ name, options, ...props }) => {
  const [field, meta] = useField(name);
  const hasError = Boolean(meta.touched && meta.error);

  return (
    <TextField
      select
      error={hasError}
      {...props}
      {...field}
      helperText={hasError && meta.error}
    >
      {options}
    </TextField>
  );
};

const ComboboxFieldWithFormik = ({
  name, options, label, ...props
}) => {
  const [field, meta] = useField(name);
  const { setFieldValue } = useFormikContext();
  const hasError = Boolean(meta.touched && meta.error);

  const handleChange = (_, value) => {
    setFieldValue(name, value);
  };

  return (
    <Autocomplete
      error={hasError}
      {...field}
      {...props}
      options={options}
      onChange={handleChange}
      helperText={hasError && meta.error}
      renderInput={(params) => <TextField {...params} label={label} />}
    />
  );
};

const CheckboxFieldWithFormik = ({
  name, options, label, warning, ...props
}) => {
  const [field, meta] = useField(name);
  const hasError = Boolean(meta.touched && meta.error);

  return (
    <FormControl style={{ margin: '20px 0 0' }}>
      <FormLabel component="legend">{label}</FormLabel>
      <Switch
        error={hasError}
        {...props}
        {...field}
        checked={field.value}
        helperText={hasError && meta.error}
      />
      {Boolean(warning) && <Typography variant="caption" color="textSecondary">{warning}</Typography>}
    </FormControl>
  );
};

const FormFieldsRenderer = ({ formProps }) => Object.keys(formProps).map((key) => {
  switch (formProps[key].type) {
    case 'file':
      return <FileFieldWithFormik key={key} {...formProps[key]} />;
    case 'select':
      return <SelectFieldWithFormik key={key} {...formProps[key]} />;
    case 'combobox':
      return <ComboboxFieldWithFormik key={key} {...formProps[key]} />;
    case 'checkbox':
      return <CheckboxFieldWithFormik key={key} {...formProps[key]} />;
    default:
      return <TextFieldWithFormik key={key} {...formProps[key]} />;
  }
});

export default FormFieldsRenderer;
