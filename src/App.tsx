import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from './store';
import {
  focusWindow,
  openApp,
  toggleCrt,
  toggleStartMenu,
} from './store/osSlice';
import { AppId, WindowState } from './types';
import { BootScreen } from './components/BootScreen';
import { WindowFrame } from './components/WindowFrame';
import { AppIcon } from './components/Icons';
import { FileExplorerApp } from './components/apps/FileExplorerApp';
import { TerminalApp } from './components/apps/TerminalApp';
import { MailApp } from './components/apps/MailApp';
import { TapeCatalogApp } from './components/apps/TapeCatalogApp';
import { NotepadApp } from './components/apps/NotepadApp';
import { SettingsApp } from './components/apps/SettingsApp';
import { AboutApp } from './components/apps/AboutApp';

const DESKTOP_SHORTCUTS: { appId: AppId; label: string }[] = [
  { appId: 'explorer', label: 'My Files' },
  { appId: 'mail', label: 'StarMail 95' },
  { appId: 'terminal', label: 'Terminal' },
  { appId: 'catalog', label: 'Tape Catalog' },
  { appId: 'settings', label: 'Settings' },
  { appId: 'about', label: 'About OS' },
];

function renderAppBody(win: WindowState) {
  switch (win.appId) {
    case 'explorer':
      return <FileExplorerApp />;
    case 'terminal':
      return <TerminalApp />;
    case 'mail':
      return <MailApp />;
    case 'catalog':
      return <TapeCatalogApp />;
    case 'notepad':
      return <NotepadApp filePath={win.payload?.filePath} />;
    case 'settings':
      return <SettingsApp />;
    case 'about':
      return <AboutApp />;
  }
}

export const App: React.FC = () => {
  const dispatch = useDispatch();
  const { booted, windows, activeWindowId, startMenuOpen, crtEnabled, wallpaper, mail } = useSelector(
    (s: RootState) => s.os,
  );
  const [selectedIcon, setSelectedIcon] = useState<AppId | null>(null);
  const [timeStr, setTimeStr] = useState(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  );

  useEffect(() => {
    const t = window.setInterval(() => {
      setTimeStr(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 15000);
    return () => window.clearInterval(t);
  }, []);

  if (!booted) {
    return (
      <>
        <BootScreen />
        {crtEnabled && <div className="crt-overlay" />}
      </>
    );
  }

  const unreadCount = mail.filter((m) => !m.read).length;

  const wallpaperClass =
    wallpaper === 'grid' ? 'wallpaper-grid' : wallpaper === 'amber' ? 'wallpaper-amber' : '';

  return (
    <div
      className={`desktop ${wallpaperClass}`}
      onMouseDown={(e) => {
        if ((e.target as HTMLElement).classList.contains('desktop')) {
          setSelectedIcon(null);
          dispatch(toggleStartMenu(false));
        }
      }}
    >
      {/* Desktop Icons */}
      <div className="desktop-icons">
        {DESKTOP_SHORTCUTS.map((item) => (
          <button
            key={item.appId}
            className={`desktop-icon ${selectedIcon === item.appId ? 'selected' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIcon(item.appId);
            }}
            onDoubleClick={(e) => {
              e.stopPropagation();
              dispatch(openApp({ appId: item.appId }));
            }}
          >
            <AppIcon id={item.appId} size={36} />
            <span>
              {item.label}
              {item.appId === 'mail' && unreadCount > 0 ? ` (${unreadCount})` : ''}
            </span>
          </button>
        ))}
      </div>

      {/* Subtle watermark */}
      <div className="desktop-watermark">
        <div className="wm-title">STARLIGHT VIDEO</div>
        <div className="wm-sub">TAPEDECK OS '95 • EST. 1986</div>
      </div>

      {/* Windows */}
      {windows.map((win) => (
        <WindowFrame key={win.id} win={win}>
          {renderAppBody(win)}
        </WindowFrame>
      ))}

      {/* Start Menu */}
      {startMenuOpen && (
        <div className="start-menu">
          <div className="start-banner">TAPEDECK 95</div>
          <div className="start-items">
            {DESKTOP_SHORTCUTS.map((item) => (
              <button
                key={item.appId}
                className="start-item"
                onClick={() => dispatch(openApp({ appId: item.appId }))}
              >
                <AppIcon id={item.appId} size={18} />
                <span>{item.label}</span>
              </button>
            ))}
            <div className="start-divider" />
            <button
              className="start-item"
              onClick={() => {
                dispatch(openApp({ appId: 'notepad', payload: { filePath: 'README.TXT' } }));
              }}
            >
              <AppIcon id="notepad" size={18} />
              <span>README.TXT</span>
            </button>
          </div>
        </div>
      )}

      {/* Taskbar */}
      <div className="taskbar">
        <button
          className={`start-btn ${startMenuOpen ? 'open' : ''}`}
          onClick={() => dispatch(toggleStartMenu())}
        >
          <AppIcon id="catalog" size={15} />
          <span>Start</span>
        </button>

        <div className="taskbar-windows">
          {windows.map((win) => (
            <button
              key={win.id}
              className={`taskbar-tab ${activeWindowId === win.id && !win.minimized ? 'active' : ''}`}
              onClick={() => dispatch(focusWindow(win.id))}
            >
              <AppIcon id={win.appId} size={14} />
              <span>{win.title}</span>
            </button>
          ))}
        </div>

        <div className="system-tray">
          <button
            className="tray-icon-btn"
            title={`CRT Scanlines: ${crtEnabled ? 'ON' : 'OFF'}`}
            onClick={() => dispatch(toggleCrt())}
          >
            {crtEnabled ? '▣' : '▢'}
          </button>
          <span>{timeStr}</span>
        </div>
      </div>

      {crtEnabled && <div className="crt-overlay" />}
    </div>
  );
};

export default App;
