import React, { useRef, useState } from 'react';
import './styles.css';

const sampleProfiles = [
  { id: 'linh', name: 'Linh', bio: 'I enjoy exploring bookstores and trying new cafés.' },
  { id: 'minh', name: 'Minh', bio: 'I like weekend hikes and discovering new music.' },
  { id: 'an', name: 'An', bio: 'I spend my free time making pottery and growing plants.' },
];

export default function SwipeDeck() {
  const [history, setHistory] = useState([]);
  const pointer = useRef(null);
  const current = sampleProfiles[history.length];
  const score = history.reduce((total, action) => total + (action.type === 'LIKE' ? 10 : -5), 0);

  function swipe(direction) {
    setHistory((previous) => {
      const card = sampleProfiles[previous.length];
      if (!card) return previous;
      const type = direction === 'right' ? 'LIKE' : direction === 'left' ? 'PASS' : 'SUPER';
      return [...previous, { card, direction, type }];
    });
  }
  function undo() { setHistory((previous) => previous.slice(0, -1)); }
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
    <p>Sample profiles · Remaining: {sampleProfiles.length - history.length} · Score: {score}</p>
    {current ? <article className="card" onPointerDown={handlePointerDown} onPointerUp={handlePointerUp} onPointerCancel={() => { pointer.current = null; }} onLostPointerCapture={() => { pointer.current = null; }}><h2>{current.name}</h2><p>{current.bio}</p></article> : <p>No profiles remaining.</p>}
    <div className="actions"><button disabled={!current} onClick={() => swipe('left')}>Pass</button><button disabled={!current} onClick={() => swipe('right')}>Like</button><button disabled={!current} onClick={() => swipe('up')}>Super</button><button disabled={!history.length} onClick={undo}>Undo</button></div>
    <p>Use arrow keys or drag a card. Press Backspace to undo.</p>
  </main>;
}
