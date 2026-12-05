import React, { useState } from 'react';
import { FormContext } from './FormContext.js';
import InputField from './InputField.jsx';
import ShowData from './ShowData.jsx';

export function validateAppeal(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Enter your name.';
  if (values.reason.trim().length < 20) errors.reason = 'Enter at least 20 characters.';
  return errors;
}

export default function SimpleForm({ onSubmit, submitting }) {
  const [values, setValues] = useState({ name: '', reason: '' });
  const errors = validateAppeal(values);
  return (
    <FormContext.Provider value={{ values, setValues, errors }}>
      <form onSubmit={(event) => { event.preventDefault(); if (!Object.keys(errors).length) onSubmit(values); }} noValidate>
        <InputField label="Your name" name="name" />
        <InputField label="Reason for appeal" name="reason" multiline />
        <button disabled={submitting} type="submit">Submit appeal</button>
      </form>
      <ShowData data={values} />
    </FormContext.Provider>
  );
}
