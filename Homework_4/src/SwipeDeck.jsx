import React, { useEffect, useRef, useState } from 'react';
import './styles.css';

export default function SwipeDeck() {
  const [history, setHistory] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [status, setStatus] = useState('Loading profiles…');
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const session = useRef(null);
  const pointer = useRef(null);
  const swiped = new Set(history.map((action) => action.profileId));
  const current = profiles.find((profile) => !swiped.has(profile._id));
  const score = history.reduce((total, action) => total + (action.direction === 'right' ? 10 : -5), 0);

  async function load() {
    try {
      if (!session.current) {
        session.current = localStorage.getItem('homework4-session') || crypto.randomUUID();
        localStorage.setItem('homework4-session', session.current);
      }
      const [profileResponse, historyResponse] = await Promise.all([fetch('/api/profiles'), fetch(`/api/swipes/${session.current}`)]);
      if (!profileResponse.ok || !historyResponse.ok) throw new Error();
      const [loadedProfiles, loadedHistory] = await Promise.all([profileResponse.json(), historyResponse.json()]);
      setProfiles(loadedProfiles);
      setHistory(loadedHistory);
      setStatus('');
    } catch { setStatus('Could not load progress. Check the server and retry.'); }
  }
  useEffect(() => { load(); }, []);

  async function change(request) {
    if (lock.current || status) return;
    lock.current = true;
    setBusy(true);
    try {
      const response = await request();
      if (!response.ok) throw new Error();
      await load();
    } catch {
      await load();
      setStatus('Action could not be confirmed. Progress was reloaded when possible.');
    } finally { lock.current = false; setBusy(false); }
  }

  function swipe(direction) {
    if (!current) return;
    change(() => fetch('/api/swipe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ profileId: current._id, direction, actionId: crypto.randomUUID(), sessionId: session.current }) }));
  }
  function undo() {
    const last = history.at(-1);
    if (last) change(() => fetch(`/api/swipe/${last.actionId}?sessionId=${encodeURIComponent(session.current)}`, { method: 'DELETE' }));
  }
  function handleKeyDown(event) {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    const actions = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up' };
    if (actions[event.key]) { event.preventDefault(); swipe(actions[event.key]); }
    if (event.key === 'Backspace') { event.preventDefault(); undo(); }
  }
  function handlePointerDown(event) {
    if (!event.isPrimary || event.button !== 0) return;
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function handlePointerUp(event) {
    if (pointer.current?.id !== event.pointerId) return;
    const dx = event.clientX - pointer.current.x;
    const dy = event.clientY - pointer.current.y;
    pointer.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) swipe(dx > 0 ? 'right' : 'left');
  }

  return <main className="deck" tabIndex={0} onKeyDown={handleKeyDown}>
    <h1>Hẹn Hò Nhưng Không Yêu</h1>
    <p>Sample profiles · Remaining: {profiles.length - swiped.size} · Score: {score}</p>
    {status && <p role="status">{status} <button onClick={load}>Retry</button></p>}
    {current ? <article className="card" onPointerDown={handlePointerDown} onPointerUp={handlePointerUp} onPointerCancel={() => { pointer.current = null; }} onLostPointerCapture={() => { pointer.current = null; }}><h2>{current.name}</h2><p>{current.bio}</p></article> : !status && <p>No profiles remaining.</p>}
    <div className="actions"><button disabled={!current || busy} onClick={() => swipe('left')}>Pass</button><button disabled={!current || busy} onClick={() => swipe('right')}>Like</button><button disabled={!current || busy} onClick={() => swipe('up')}>Super</button><button disabled={!history.length || busy} onClick={undo}>Undo</button></div>
    <p>Use arrow keys or drag a card. Press Backspace to undo.</p>
  </main>;
}
