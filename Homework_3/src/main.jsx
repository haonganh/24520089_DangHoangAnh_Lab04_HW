import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';

createRoot(document.getElementById('root')).render(
  <React.StrictMode><BrowserRouter><main><h1>Photo gallery</h1></main></BrowserRouter></React.StrictMode>,
);
