import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import SwipeDeck from './SwipeDeck.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode><BrowserRouter><SwipeDeck /></BrowserRouter></React.StrictMode>,
);
