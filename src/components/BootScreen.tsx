import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { finishBoot } from '../store/osSlice';

const BOOT_LINES = [
  'STARLIGHT BIOS v4.20 (C) 1995',
  'CPU : 486DX2-66MHz ... OK',
  'RAM : 16384 KB OK',
  'DISK: C:\\STARLIGHT_VIDEO [420 MB]',
  'MODEM: COM2 14400 BPS READY',
  'LOADING TAPEDECK OS 95...',
];

export const BootScreen: React.FC = () => {
  const dispatch = useDispatch();
  const [step, setStep] = useState(1);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStep((s) => {
        if (s >= BOOT_LINES.length) {
          window.clearInterval(timer);
          window.setTimeout(() => dispatch(finishBoot()), 320);
          return s;
        }
        return s + 1;
      });
    }, 220);
    return () => window.clearInterval(timer);
  }, [dispatch]);

  const pct = Math.round((step / BOOT_LINES.length) * 100);

  return (
    <div className="boot-screen">
      <div>
        <div className="boot-logo">TAPEDECK OS '95</div>
        {BOOT_LINES.slice(0, step).map((line) => (
          <div key={line}>{line}</div>
        ))}
        <div className="boot-bar-wrap">
          <div className="boot-bar-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 18 }}>
        <span>PRESS SKIP OR WAIT...</span>
        <button className="retro-btn" onClick={() => dispatch(finishBoot())}>
          Skip Boot →
        </button>
      </div>
    </div>
  );
};
