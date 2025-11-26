import React, { useState } from 'react';
import {
  TextField,
  Select, MenuItem, InputLabel, FormControl, FormHelperText,
} from '@material-ui/core';
import { DatePicker } from '@material-ui/pickers';

const CardInput = ({
  categories, defaultData = {
    name: '', cost: '', date: new Date(), categoryId: '',
  }, renderControls, handleAdd, handleUpdate, mode = 'ADD',
}) => {
  const [values, setValues] = useState({
    ...defaultData,
  });
  const [errors, setErrors] = useState({});
  let isValid = true;

  const resetValidation = () => {
    isValid = true;
    setErrors({});
  };

  const checkName = () => {
    if (!values.name.trim()) {
      setErrors((prevErrors) => ({ ...prevErrors, name: 'Name is required' }));
      return false;
    }
    return true;
  };

  const checkCost = () => {
    if (!values.cost.trim()) {
      setErrors((prevErrors) => ({ ...prevErrors, cost: 'Cost is required' }));
      return false;
    }
    return true;
  };

  const checkCategory = () => {
    if (!values.categoryId) {
      setErrors((prevErrors) => ({ ...prevErrors, category: 'Category is required' }));
      return false;
    }
    return true;
  };

  const validate = () => {
    resetValidation();
    checkName();
    checkCost();
    checkCategory();
    isValid = checkName() && checkCost() && checkCategory();
  };

  const handleInputChange = ({ target: { value, name } }) => {
    setValues({ ...values, [name]: value });
  };

  const handleDatePickerChange = (date) => {
    setValues({ ...values, date: date.toISODate() });
  };

  const handleSubmit = () => {
    validate();

    if (isValid) {
      if (mode === 'UPDATE') {
        handleUpdate(values);
      } else {
        handleAdd(values);
      }
      setValues({
        name: '', cost: '', date: new Date(), categoryId: '',
      });
    }
  };

  return (
    <>
      <TextField label="Name" name="name" onChange={handleInputChange} value={values.name} error={Boolean(errors.name)} helperText={errors.name} />
      <TextField className="card-cost" type="number" label="Cost" name="cost" onChange={handleInputChange} value={values.cost} error={Boolean(errors.cost)} helperText={errors.cost} />
      <DatePicker label="Date" value={values.date} name="date" onChange={handleDatePickerChange} renderInput={(props) => <TextField {...props} />} />
      <FormControl className="card-select" error={Boolean(errors.category)}>
        <InputLabel id="category-label">Category</InputLabel>
        <Select labelId="category-labe" onChange={handleInputChange} name="categoryId" value={values.categoryId} className="card-select">
          {categories.map((el) => (
            <MenuItem key={el.id} value={el.id}>{el.name}</MenuItem>
          ))}
        </Select>
        <FormHelperText>{errors.category}</FormHelperText>
      </FormControl>
      {renderControls(handleSubmit)}
    </>
  );
};

export default CardInput;
