import { useEffect, useState } from 'react';

export function useAppealSlaTimer(deadline) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const interval = setInterval(update, 1000);
    document.addEventListener('visibilitychange', update);
    return () => { clearInterval(interval); document.removeEventListener('visibilitychange', update); };
  }, [deadline]);
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}
