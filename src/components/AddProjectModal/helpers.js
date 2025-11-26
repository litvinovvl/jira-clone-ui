import * as Yup from 'yup';

export const initialValues = { key: '', name: '' };
export const validationSchema = Yup.object({
  key:
    Yup
      .string()
      .min(2, 'This value should be longer than 2 charachters')
      .max(5, 'This value should be shorter than 5 charachters')
      .required('This field is required'),
  name:
    Yup
      .string()
      .min(2, 'This value should be longer than 2 charachters')
      .required('This field is required'),
});

export const addProjectFormProps = ({
  key: {
    label: 'Key',
    name: 'key',
    inputProps: { style: { textTransform: 'uppercase' } },
  },
  name: {
    label: 'Name',
    name: 'name',
  },
  logo: {
    label: 'Logo',
    name: 'logo',
    type: 'file',
  },
});
