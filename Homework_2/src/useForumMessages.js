import { useCallback, useEffect, useState } from 'react';

export function useForumMessages(playerId) {
  const [appeals, setAppeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0);
  const refresh = useCallback(() => setVersion((value) => value + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    setAppeals([]);
    async function load() {
      try {
        const response = await fetch(`/api/appeals/${encodeURIComponent(playerId)}`, { signal: controller.signal });
        if (!response.ok) throw new Error('Unable to load appeals.');
        const data = await response.json();
        if (!controller.signal.aborted) setAppeals(data);
      } catch (err) {
        if (!controller.signal.aborted) setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, [playerId, version]);

  const submit = async (values) => {
    const response = await fetch(`/api/appeals/${encodeURIComponent(playerId)}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values),
    });
    if (!response.ok) throw new Error('Unable to submit appeal.');
    refresh();
  };
  return { appeals, loading, error, refresh, submit };
}
