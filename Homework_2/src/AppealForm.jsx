import { createContext, useContext, useId, useState } from 'react';

const FormContext = createContext(null);

export function validateAppeal(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Enter your name.';
  if (values.reason.trim().length < 20) errors.reason = 'Enter at least 20 characters.';
  return errors;
}

function InputField({ label, name, multiline = false }) {
  const { values, setValues, errors } = useContext(FormContext);
  const id = useId();
  const error = errors[name];
  const props = {
    id, name, value: values[name],
    onChange: (event) => setValues({ ...values, [name]: event.target.value }),
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
  };
  return <div><label htmlFor={id}>{label}</label>{multiline ? <textarea {...props} /> : <input {...props} />}{error && <span id={`${id}-error`} role="alert">{error}</span>}</div>;
}

export default function AppealForm({ onSubmit, submitting }) {
  const [values, setValues] = useState({ name: '', reason: '' });
  const errors = validateAppeal(values);
  return (
    <FormContext.Provider value={{ values, setValues, errors }}>
      <form onSubmit={(event) => { event.preventDefault(); if (!Object.keys(errors).length) onSubmit(values); }} noValidate>
        <InputField label="Your name" name="name" />
        <InputField label="Reason for appeal" name="reason" multiline />
        <button disabled={submitting} type="submit">Submit appeal</button>
      </form>
      <dl><dt>Name</dt><dd>{values.name}</dd><dt>Reason</dt><dd>{values.reason}</dd></dl>
    </FormContext.Provider>
  );
}
