import React from 'react';
import * as Yup from 'yup';

export const getLoginFormProps = () => ({
  email: {
    label: 'Email',
    name: 'email',
  },
  password: {
    label: 'Password',
    name: 'password',
    type: 'password',
  },
});

export const initialValues = {
  email: '',
  password: '',
};

export const validationSchema = Yup.object({
  email:
    Yup
      .string()
      .email('Email is not valid')
      .required('This field is required'),
  password:
    Yup
      .string()
      .required('This field is required'),
});

export const getLoginTitles = (handleSignpLinkClick) => ({
  formTitle: 'Login',
  buttonTitle: 'Sign in',
  tooltipTitle: (
    <>
      Not a member?
      {' '}
      <span onClick={handleSignpLinkClick} className="link">Sign up now</span>
    </>
  ),
});
