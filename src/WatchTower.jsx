import React, { useEffect, useState } from 'react';
import './WatchTower.css';

function AnalogClock({ date }) {
  const seconds = date.getSeconds();
  const minutes = date.getMinutes();
  const hours = date.getHours() % 12;

  const secondDeg = seconds * 6; // 360 / 60
  const minuteDeg = minutes * 6 + seconds * 0.1; // add smoothness
  const hourDeg = hours * 30 + minutes * 0.5; // 360 / 12

  return (
    <div className="analog-clock">
      <div className="face">
        <div className="hand hour" style={{ transform: `rotate(${hourDeg}deg)` }} />
        <div className="hand minute" style={{ transform: `rotate(${minuteDeg}deg)` }} />
        <div className="hand second" style={{ transform: `rotate(${secondDeg}deg)` }} />
        <div className="center" />
      </div>
    </div>
  );
}

export default function WatchTower() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const timeString = now.toLocaleTimeString();
  const dateString = now.toLocaleDateString();

  return (
    <div className="watchtower-root">
      <div className="tower-and-clock">
        <svg className="tower" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="70" y="40" width="60" height="200" rx="8" fill="#6b4f4f" />
          <rect x="85" y="20" width="30" height="20" rx="3" fill="#4a2f2f" />
          <circle cx="100" cy="100" r="22" fill="#e9e6d7" />
          <rect x="90" y="115" width="20" height="100" fill="#4a2f2f" />
          <polygon points="60,40 100,5 140,40" fill="#8b6b6b" />
        </svg>

        <div className="clock-panel">
          <AnalogClock date={now} />
          <div className="digital">
            <div className="time">{timeString}</div>
            <div className="date">{dateString}</div>
          </div>
        </div>
      </div>

      <p className="hint">A simple watch tower with analog + digital clock. Press refresh to reload.</p>
    </div>
  );
}
