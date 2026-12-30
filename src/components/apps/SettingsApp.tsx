import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { setWallpaper, toggleCrt, toggleSound } from '../../store/osSlice';
import { WallpaperId } from '../../types';

export const SettingsApp: React.FC = () => {
  const dispatch = useDispatch();
  const { crtEnabled, wallpaper, soundEnabled } = useSelector((s: RootState) => s.os);

  const walls: { id: WallpaperId; label: string }[] = [
    { id: 'teal', label: 'Teal Dusk' },
    { id: 'grid', label: 'Neon Grid' },
    { id: 'amber', label: 'Amber Den' },
  ];

  return (
    <div className="panel-app">
      <div className="setting-row bevel-in">
        <div>
          <strong>CRT Scanlines</strong>
          <div style={{ fontSize: 11, color: '#555' }}>Subtle monitor scanlines & vignette</div>
        </div>
        <button className="retro-btn" onClick={() => dispatch(toggleCrt())}>
          {crtEnabled ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className="setting-row bevel-in">
        <div>
          <strong>System Chimes</strong>
          <div style={{ fontSize: 11, color: '#555' }}>Optional status toggle</div>
        </div>
        <button className="retro-btn" onClick={() => dispatch(toggleSound())}>
          {soundEnabled ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className="setting-row bevel-in" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
        <strong>Desktop Wallpaper</strong>
        <div className="wallpaper-swatches">
          {walls.map((w) => (
            <button
              key={w.id}
              className="retro-btn swatch-btn"
              style={wallpaper === w.id ? { background: '#000080', color: '#fff' } : undefined}
              onClick={() => dispatch(setWallpaper(w.id))}
            >
              {w.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
