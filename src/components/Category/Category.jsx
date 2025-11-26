import React, { useState, useEffect } from 'react';
import {
  Grid, Paper, IconButton, TextField,
} from '@material-ui/core';
import BackspaceIcon from '@material-ui/icons/Backspace';
import AddBoxIcon from '@material-ui/icons/AddBox';
import withRemoteConnection from '../HOC/withRemoteConnection';
import CategoryService from '../../services/Categories';
import './style.css';

const Category = withRemoteConnection(({ performRemoteAction }) => {
  const [categories, setCategories] = useState([]);
  const [value, setValue] = useState('');
  const [errors, setErrors] = useState({});
  let isValid = true;

  const service = new CategoryService();

  const handleInputChange = ({ target: { value: inputValue } }) => {
    setValue(inputValue);
  };

  const resetValidation = () => {
    isValid = true;
    setErrors({});
  };

  const validate = () => {
    resetValidation();
    if (!value.trim()) {
      isValid = false;
      setErrors((prevErrors) => ({ ...prevErrors, name: 'Name is required' }));
    }
  };

  const load = async () => {
    const userCategories = await service.getUserCategories();
    setCategories(userCategories);
  };

  const deleteCategory = async (id) => {
    await service.deleteCategory(id);
    await load();
  };

  const addCategory = async () => {
    await service.addCategory({ name: value.trim() });
    setValue('');
    await load();
  };

  const handleDelete = (id) => {
    performRemoteAction(deleteCategory.bind(null, id));
  };

  const handleAdd = () => {
    validate();
    if (isValid) {
      performRemoteAction(addCategory.bind(null));
    }
  };

  useEffect(load, []);

  return (
    <div className="caregories-wrapper">
      <div className="input-container">
        <TextField label="Category" name="name" onChange={handleInputChange} value={value} error={Boolean(errors.name)} helperText={errors.name} />
        <IconButton className="caregories-add-btn" onClick={handleAdd}>
          <AddBoxIcon />
        </IconButton>
      </div>
      <Grid container spacing={2} className="caregories-container">
        {categories.map((el) => (
          <Grid item xs={6} key={el.id}>
            <Paper className="caregories">
              <div>{el.name}</div>
              <IconButton className="caregories-delete-btn" onClick={() => handleDelete(el.id)}>
                <BackspaceIcon />
              </IconButton>
            </Paper>
          </Grid>

        ))}
      </Grid>
    </div>
  );
});

export default Category;
