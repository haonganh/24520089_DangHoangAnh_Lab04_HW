import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import PhotoGalleryLayout from './PhotoGalleryLayout.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode><BrowserRouter><PhotoGalleryLayout /></BrowserRouter></React.StrictMode>,
);
