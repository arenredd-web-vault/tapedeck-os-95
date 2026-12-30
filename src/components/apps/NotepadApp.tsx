import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { findNode, updateFileContent } from '../../store/osSlice';

export const NotepadApp: React.FC<{ filePath?: string }> = ({ filePath }) => {
  const dispatch = useDispatch();
  const fs = useSelector((s: RootState) => s.os.fs);

  const node = filePath ? findNode(fs, filePath.split('/').filter(Boolean)) : null;
  const content = node?.type === 'file' ? (node.content ?? '') : '';

  return (
    <div className="notepad-app">
      <div style={{ fontSize: 11, color: '#333' }}>
        File: <strong>{filePath ? `C:\\${filePath.replace(/\//g, '\\')}` : 'Untitled.txt'}</strong>
      </div>
      <textarea
        className="notepad-textarea bevel-in"
        value={content}
        onChange={(e) => {
          if (filePath) {
            dispatch(updateFileContent({ path: filePath, content: e.target.value }));
          }
        }}
        placeholder="Type notes here..."
        spellCheck={false}
      />
    </div>
  );
};
