import React from 'react';
import { AppId } from '../types';

export const AppIcon: React.FC<{ id: AppId; size?: number }> = ({ id, size = 36 }) => {
  const props = { width: size, height: size, viewBox: '0 0 32 32', shapeRendering: 'crispEdges' as const };
  switch (id) {
    case 'explorer':
      return (
        <svg {...props}>
          <rect x="2" y="7" width="12" height="5" fill="#e6b800" />
          <rect x="2" y="10" width="28" height="17" fill="#ffd94d" stroke="#5c4300" strokeWidth="2" />
          <rect x="4" y="12" width="24" height="3" fill="#fff2a8" />
        </svg>
      );
    case 'terminal':
      return (
        <svg {...props}>
          <rect x="2" y="4" width="28" height="24" fill="#10251c" stroke="#404040" strokeWidth="2" />
          <rect x="4" y="6" width="24" height="20" fill="#07120d" />
          <path d="M7 12l5 4-5 4M15 20h8" stroke="#52ff9b" strokeWidth="2.2" fill="none" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...props}>
          <rect x="2" y="7" width="28" height="18" fill="#ffffff" stroke="#1f3b70" strokeWidth="2" />
          <path d="M3 8l13 10L29 8" fill="none" stroke="#d6337b" strokeWidth="2" />
          <rect x="20" y="18" width="8" height="5" fill="#ffbe3b" />
        </svg>
      );
    case 'catalog':
      return (
        <svg {...props}>
          <rect x="2" y="8" width="28" height="16" fill="#2c2f3a" stroke="#000" strokeWidth="2" />
          <rect x="5" y="11" width="22" height="6" fill="#f3efe0" />
          <circle cx="9" cy="20" r="2.2" fill="#d6337b" />
          <circle cx="23" cy="20" r="2.2" fill="#ffbe3b" />
        </svg>
      );
    case 'notepad':
      return (
        <svg {...props}>
          <rect x="5" y="3" width="22" height="26" fill="#fffef2" stroke="#404040" strokeWidth="2" />
          <rect x="5" y="3" width="22" height="5" fill="#1084d0" />
          <path d="M9 12h14M9 16h14M9 20h10M9 24h12" stroke="#555" strokeWidth="1.5" />
        </svg>
      );
    case 'settings':
      return (
        <svg {...props}>
          <rect x="4" y="4" width="24" height="24" fill="#d4d0c8" stroke="#404040" strokeWidth="2" />
          <rect x="8" y="9" width="16" height="3" fill="#808080" />
          <rect x="14" y="7" width="4" height="7" fill="#000080" />
          <rect x="8" y="19" width="16" height="3" fill="#808080" />
          <rect x="10" y="17" width="4" height="7" fill="#d6337b" />
        </svg>
      );
    case 'about':
      return (
        <svg {...props}>
          <circle cx="16" cy="16" r="13" fill="#1084d0" stroke="#000080" strokeWidth="2" />
          <rect x="14" y="13" width="4" height="11" fill="#ffffff" />
          <rect x="14" y="7" width="4" height="4" fill="#ffffff" />
        </svg>
      );
  }
};

export const FolderIcon: React.FC = () => (
  <svg width="34" height="34" viewBox="0 0 32 32" shapeRendering="crispEdges">
    <rect x="2" y="7" width="12" height="5" fill="#e6b800" />
    <rect x="2" y="10" width="28" height="17" fill="#ffd94d" stroke="#5c4300" strokeWidth="2" />
  </svg>
);

export const FileIcon: React.FC = () => (
  <svg width="34" height="34" viewBox="0 0 32 32" shapeRendering="crispEdges">
    <path d="M6 3h14l6 6v20H6z" fill="#ffffff" stroke="#404040" strokeWidth="2" />
    <path d="M20 3v6h6" fill="#d4d0c8" stroke="#404040" strokeWidth="1.5" />
    <path d="M10 14h12M10 18h12M10 22h8" stroke="#666" strokeWidth="1.5" />
  </svg>
);
