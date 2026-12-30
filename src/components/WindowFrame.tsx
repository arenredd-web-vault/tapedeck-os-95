import React, { useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import {
  closeWindow,
  focusWindow,
  minimizeWindow,
  moveWindow,
  toggleMaximizeWindow,
} from '../store/osSlice';
import { WindowState } from '../types';
import { AppIcon } from './Icons';

interface Props {
  win: WindowState;
  children: React.ReactNode;
}

export const WindowFrame: React.FC<Props> = ({ win, children }) => {
  const dispatch = useDispatch();
  const activeId = useSelector((s: RootState) => s.os.activeWindowId);
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  if (win.minimized) return null;

  const onPointerDownTitle = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dispatch(focusWindow(win.id));
    if (win.maximized) return;
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMoveTitle = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    dispatch(moveWindow({ id: win.id, x: dragRef.current.origX + dx, y: dragRef.current.origY + dy }));
  };

  const onPointerUpTitle = () => {
    dragRef.current = null;
  };

  return (
    <div
      className={`window ${activeId === win.id ? 'active' : ''} ${win.maximized ? 'maximized' : ''}`}
      style={{
        left: win.x,
        top: win.y,
        width: win.width,
        height: win.height,
        zIndex: win.zIndex,
      }}
      onMouseDown={() => {
        if (activeId !== win.id) dispatch(focusWindow(win.id));
      }}
    >
      <div
        className="window-titlebar"
        onPointerDown={onPointerDownTitle}
        onPointerMove={onPointerMoveTitle}
        onPointerUp={onPointerUpTitle}
        onDoubleClick={() => dispatch(toggleMaximizeWindow(win.id))}
      >
        <div className="window-title-left">
          <AppIcon id={win.appId} size={15} />
          <span>{win.title}</span>
        </div>
        <div className="window-controls">
          <button
            className="win-ctrl-btn"
            aria-label="Minimize"
            onClick={() => dispatch(minimizeWindow(win.id))}
          >
            _
          </button>
          <button
            className="win-ctrl-btn"
            aria-label="Maximize"
            onClick={() => dispatch(toggleMaximizeWindow(win.id))}
          >
            {win.maximized ? '❐' : '□'}
          </button>
          <button
            className="win-ctrl-btn"
            aria-label="Close"
            onClick={() => dispatch(closeWindow(win.id))}
          >
            ×
          </button>
        </div>
      </div>
      <div className="window-body">{children}</div>
    </div>
  );
};
