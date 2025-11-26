import React from 'react';
import * as Yup from 'yup';

export const getRegistrationFormProps = () => ({
  name: {
    label: 'Name',
    name: 'name',
  },
  email: {
    label: 'Email',
    name: 'email',
  },
  password: {
    label: 'Password',
    name: 'password',
    type: 'password',
  },
  birthDate: {
    label: 'Date of birth',
    name: 'birthDate',
    type: 'date',
    InputLabelProps: { shrink: true },
  },
});

export const initialValues = {
  name: '',
  email: '',
  password: '',
  birthDate: '',
};

export const validationSchema = Yup.object({
  name:
    Yup
      .string()
      .required('This field is required')
      .min(2, 'Name should have at least 2 characters'),
  email:
    Yup
      .string()
      .email('Email is not valid')
      .required('This field is required'),
  password:
    Yup
      .string()
      .min(8, 'Password should have at least 8 characters')
      .required('This field is required'),
  birthDate:
    Yup
      .date()
      .max(new Date(), 'Birth date should be before today')
      .required('This field is required'),
});

export const getRegistrationTitles = (handleLoginLinkClick) => ({
  formTitle: 'Registration',
  buttonTitle: 'Sign up',
  tooltipTitle: (
    <>
      Already have an account?
      {' '}
      <span onClick={handleLoginLinkClick} className="link">Sign in now</span>
    </>
  ),
});
