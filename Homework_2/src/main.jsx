import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, NavLink, Outlet, Route, Routes, useParams } from 'react-router';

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
  return <p>Select a player dossier.</p>;
}

function DossierDetail() {
  const { playerID } = useParams();
  const player = players.find((item) => item.id === playerID);
  if (!player) return <p role="alert">404: Player dossier not found.</p>;

  return (
    <section>
      <h2>{player.name}</h2>
      <dl>
        <dt>Player</dt><dd>{player.name}</dd>
        <dt>Case details</dt><dd>Pending specification</dd>
      </dl>
    </section>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DossierLayout />}>
          <Route index element={<DossierPlaceholder />} />
          <Route path="dossier/:playerID" element={<DossierDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
