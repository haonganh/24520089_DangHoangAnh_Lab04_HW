import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, NavLink, Route, Routes } from 'react-router';
import SwipeDeck from './SwipeDeck.jsx';
import FairPlayAppealPortal from './FairPlayAppealPortal.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode><BrowserRouter><nav className="navigation"><NavLink to="/">Swipe deck</NavLink><NavLink to="/dossier/himass">Himass</NavLink><NavLink to="/dossier/tanvuu">TanVuu</NavLink></nav><Routes><Route path="/" element={<SwipeDeck />} /><Route path="/dossier/himass" element={<FairPlayAppealPortal name="Himass" />} /><Route path="/dossier/tanvuu" element={<FairPlayAppealPortal name="TanVuu" />} /><Route path="*" element={<main className="deck" role="alert">Page not found.</main>} /></Routes></BrowserRouter></React.StrictMode>,
);
