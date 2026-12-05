import React, { useMemo } from 'react';
import { useAppealSlaTimer } from './useAppealSlaTimer.js';

function computeMatrix(data) {
  if (data.actual == null || data.baseline == null) return null;
  return { actual: data.actual, baseline: data.baseline, difference: data.actual - data.baseline };
}

export default function FairPlayAppealPortal({ name }) {
  const { seconds, error } = useAppealSlaTimer();
  const dossierData = useMemo(() => ({ actual: null, baseline: null }), [name]);
  const matrix = useMemo(() => computeMatrix(dossierData), [dossierData]);
  return <main className="deck"><h1>{name} dossier</h1><p>Case details are awaiting the assignment data.</p><p>Example SLA: {seconds === null ? 'synchronizing…' : `${seconds} seconds remaining`}</p>{error && <p role="alert">{error}</p>}<h2>Disproportionality matrix</h2>{matrix ? <dl><dt>Actual</dt><dd>{matrix.actual}</dd><dt>Baseline</dt><dd>{matrix.baseline}</dd><dt>Difference</dt><dd>{matrix.difference}</dd></dl> : <p>Unavailable until actual and baseline values are provided.</p>}</main>;
}
