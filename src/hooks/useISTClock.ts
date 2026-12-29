import { useEffect, useState } from 'react';

export function useISTClock() {
  const formatTime = () => {
    const now = new Date();
    const time = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(now);
    const date = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(now);
    return { time, date };
  };

  const [clock, setClock] = useState(formatTime);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClock(formatTime());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return clock;
}
