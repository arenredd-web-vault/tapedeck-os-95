import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { findNode, openApp } from '../../store/osSlice';
import { FileIcon, FolderIcon } from '../Icons';

export const FileExplorerApp: React.FC = () => {
  const dispatch = useDispatch();
  const fs = useSelector((s: RootState) => s.os.fs);
  const [path, setPath] = useState<string[]>([]);

  const currentFolder = findNode(fs, path);
  const entries = currentFolder?.children ?? [];

  return (
    <div className="explorer-app">
      <div className="explorer-toolbar">
        <button className="retro-btn" disabled={path.length === 0} onClick={() => setPath(path.slice(0, -1))}>
          ↑ Up
        </button>
        <div className="explorer-address bevel-in">C:\{path.join('\\')}</div>
      </div>

      <div className="explorer-grid bevel-in">
        {entries.map((entry) => (
          <button
            key={entry.name}
            className="explorer-entry"
            onDoubleClick={() => {
              if (entry.type === 'folder') {
                setPath([...path, entry.name]);
              } else {
                const filePath = [...path, entry.name].join('/');
                dispatch(openApp({ appId: 'notepad', payload: { filePath } }));
              }
            }}
            onClick={() => {
              // Single click helpful hint on touch/mobile
            }}
          >
            {entry.type === 'folder' ? <FolderIcon /> : <FileIcon />}
            <span>{entry.name}</span>
          </button>
        ))}
      </div>

      <div className="explorer-status">
        {entries.length} object(s) — Double-click a folder or file to open
      </div>
    </div>
  );
};
