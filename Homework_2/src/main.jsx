import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, NavLink, Outlet, Route, Routes } from 'react-router';

const players = [{ id: 'himass', name: 'Himass' }, { id: 'tanvuu', name: 'TanVuu' }];

function DossierLayout() {
  return (
    <main>
      <h1>Esports Fair-Play Appeal Tribunal</h1>
      <nav aria-label="Player dossiers">
        {players.map((player) => (
          <NavLink key={player.id} to={`/dossier/${player.id}`}>{player.name}</NavLink>
        ))}
      </nav>
      <Outlet />
    </main>
  );
}

function DossierPlaceholder() {
  return <p>Select a player dossier. Case details are pending.</p>;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DossierLayout />}>
          <Route index element={<DossierPlaceholder />} />
          <Route path="dossier/:playerID" element={<DossierPlaceholder />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
