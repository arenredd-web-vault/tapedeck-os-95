import React from 'react';
import { AppIcon } from '../Icons';

export const AboutApp: React.FC = () => (
  <div className="panel-app" style={{ alignItems: 'flex-start' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <AppIcon id="catalog" size={44} />
      <div>
        <div style={{ fontFamily: 'var(--font-pixel)', fontSize: 14 }}>TapeDeck OS '95</div>
        <div style={{ fontSize: 11, color: '#444' }}>Build 1.4.95 • Starlight Video Edition</div>
      </div>
    </div>
    <div className="bevel-in" style={{ width: '100%', padding: 10, background: '#fff' }}>
      An original 1995-inspired desktop environment built from scratch with React, TypeScript, Vite, and Redux Toolkit.
      <br />
      <br />
      <strong>Included Apps:</strong>
      <br />• StarMail 95 (Inbox & Composer)
      <br />• DOS Terminal (Interactive Commands)
      <br />• File Explorer & Notepad
      <br />• VHS Tape Catalog
      <br />• Display Settings (CRT & Wallpapers)
    </div>
  </div>
);
