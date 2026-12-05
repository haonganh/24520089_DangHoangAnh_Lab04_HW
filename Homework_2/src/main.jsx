import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, NavLink, Outlet, Route, Routes, useParams } from 'react-router';
import { useState } from 'react';
import AppealForm from './AppealForm.jsx';
import { useAppeals } from './useAppeals.js';
import { useAppealSlaTimer } from './useAppealSlaTimer.js';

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
    <section key={player.id}>
      <h2>{player.name}</h2>
      <dl>
        <dt>Player</dt><dd>{player.name}</dd>
        <dt>Case details</dt><dd>Pending specification</dd>
      </dl>
      <AppealPanel key={player.id} playerId={player.id} />
    </section>
  );
}

function AppealPanel({ playerId }) {
  const { appeals, loading, error, refresh, submit } = useAppeals(playerId);
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  const [deadline] = useState(() => Date.now() + 24 * 60 * 60 * 1000);
  const remaining = useAppealSlaTimer(deadline);
  async function handleSubmit(values) {
    setSubmitting(true);
    setSubmitStatus('');
    try { await submit(values); setSubmitStatus('Appeal submitted.'); }
    catch (err) { setSubmitStatus(err.message); }
    finally { setSubmitting(false); }
  }
  return <>
    <p>Example SLA countdown: {remaining} seconds</p>
    <h3>Submit an appeal</h3>
    <AppealForm onSubmit={handleSubmit} submitting={submitting} />
    <p role="status">{submitStatus}</p>
    <h3>Appeals</h3>
    {loading && <p>Loading appeals…</p>}
    {error && <div role="alert">{error} <button onClick={refresh}>Retry</button></div>}
    {!loading && !error && (appeals.length ? <ul>{appeals.map((appeal) => <li key={appeal.id}><strong>{appeal.name}</strong>: {appeal.reason}</li>)}</ul> : <p>No appeals yet.</p>)}
  </>;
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
