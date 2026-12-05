import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, NavLink, Outlet, Route, Routes, useParams } from 'react-router';
import { useState } from 'react';
import AppealForm from './AppealForm.jsx';
import { useAppeals } from './useAppeals.js';
import { useAppealSlaTimer } from './useAppealSlaTimer.js';
import './styles.css';

const players = [{ id: 'himass', name: 'Himass' }, { id: 'tanvuu', name: 'TanVuu' }];

function DossierLayout() {
  return (
    <main className="app-shell">
      <header className="page-header">
        <p className="brand">Fair-play tribunal</p>
        <h1>Appeal center</h1>
        <p>Review a player dossier and submit an appeal.</p>
      </header>
      <nav className="player-nav" aria-label="Player dossiers">
        {players.map((player) => (
          <NavLink key={player.id} to={`/dossier/${player.id}`}>{player.name}</NavLink>
        ))}
      </nav>
      <div className="content"><Outlet /></div>
    </main>
  );
}

function DossierPlaceholder() {
  return <section className="welcome"><h2>Choose a player</h2><p>Select Himass or TanVuu to open their dossier and appeal form.</p></section>;
}

function DossierDetail() {
  const { playerID } = useParams();
  const player = players.find((item) => item.id === playerID);
  if (!player) return <p role="alert">404: Player dossier not found.</p>;

  return (
    <section className="dossier" key={player.id}>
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
    <p className="timer">Example SLA countdown <strong>{remaining.toLocaleString()} seconds</strong></p>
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
