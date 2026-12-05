import { useEffect, useState } from 'react';

export function useAppealSlaTimer() {
  const [clock, setClock] = useState(null);
  const [error, setError] = useState('');
  const [now, setNow] = useState(() => performance.now());

  useEffect(() => {
    let controller;
    function sync() {
      controller?.abort();
      controller = new AbortController();
      const signal = controller.signal;
      const started = performance.now();
      fetch('/api/sla', { signal }).then((response) => {
        if (!response.ok) throw new Error('SLA synchronization failed.');
        return response.json();
      }).then((data) => {
        if (!Number.isFinite(data.serverTime) || !Number.isFinite(data.deadline)) throw new Error('Invalid SLA response.');
        const received = performance.now();
        setClock({ remaining: data.deadline - data.serverTime - (received - started) / 2, received });
        setNow(received);
        setError('');
      }).catch(() => { if (!signal.aborted) setError('Unable to synchronize the timer.'); });
    }
    const visibility = () => { if (document.visibilityState === 'visible') sync(); };
    sync();
    const interval = setInterval(() => setNow(performance.now()), 1000);
    document.addEventListener('visibilitychange', visibility);
    return () => { controller?.abort(); clearInterval(interval); document.removeEventListener('visibilitychange', visibility); };
  }, []);

  return { seconds: clock ? Math.max(0, Math.ceil((clock.remaining - (now - clock.received)) / 1000)) : null, error };
}
