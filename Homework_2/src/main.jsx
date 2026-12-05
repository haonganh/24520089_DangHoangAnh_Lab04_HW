import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import { useState } from 'react';
import AppealForm from './AppealForm.jsx';
import { useAppeals } from './useAppeals.js';
import { useAppealSlaTimer } from './useAppealSlaTimer.js';
import './styles.css';
import PeopleLayout from './PeopleLayout.jsx';
import PersonDetail from './PersonDetail.jsx';

const players = [{ id: 'himass', name: 'Himass' }, { id: 'tanvuu', name: 'TanVuu' }];

function DossierPlaceholder() {
  return <section className="welcome"><h2>Choose a player</h2><p>Select Himass or TanVuu to open their dossier and appeal form.</p></section>;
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
        <Route path="/" element={<PeopleLayout players={players} />}>
          <Route index element={<DossierPlaceholder />} />
          <Route path="dossier/:playerID" element={<PersonDetail players={players} AppealPanel={AppealPanel} />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
