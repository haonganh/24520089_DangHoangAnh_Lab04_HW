import React from 'react';
import { useParams } from 'react-router';

export default function PersonDetail({ players, AppealPanel }) {
  const { playerID } = useParams();
  const player = players.find((item) => item.id === playerID);
  if (!player) return <p role="alert">404: Player dossier not found.</p>;
  return (
    <section className="dossier" key={player.id}>
      <h2>{player.name}</h2>
      <dl><dt>Player</dt><dd>{player.name}</dd><dt>Case details</dt><dd>Pending specification</dd></dl>
      <AppealPanel key={player.id} playerId={player.id} />
    </section>
  );
}
