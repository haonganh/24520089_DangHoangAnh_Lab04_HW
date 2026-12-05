import React from 'react';
import { NavLink, Outlet } from 'react-router';

export default function PeopleLayout({ players }) {
  return (
    <main className="app-shell">
      <header className="page-header">
        <p className="brand">Fair-play tribunal</p>
        <h1>Appeal center</h1>
        <p>Review a player dossier and submit an appeal.</p>
      </header>
      <nav className="player-nav" aria-label="Player dossiers">
        {players.map((player) => <NavLink key={player.id} to={`/dossier/${player.id}`}>{player.name}</NavLink>)}
      </nav>
      <div className="content"><Outlet /></div>
    </main>
  );
}
