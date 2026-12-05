import React, { useId } from 'react';
import { useFormContext } from './FormContext.js';

export default function InputField({ label, name, multiline = false }) {
  const { values, setValues, errors } = useFormContext();
  const id = useId();
  const error = errors[name];
  const props = { id, name, value: values[name], onChange: (event) => setValues({ ...values, [name]: event.target.value }), 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${id}-error` : undefined };
  return <div><label htmlFor={id}>{label}</label>{multiline ? <textarea {...props} /> : <input {...props} />}{error && <span id={`${id}-error`} role="alert">{error}</span>}</div>;
}
