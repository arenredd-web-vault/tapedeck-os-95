export type AppId =
  | 'explorer'
  | 'terminal'
  | 'mail'
  | 'catalog'
  | 'notepad'
  | 'settings'
  | 'about';

export interface WindowState {
  id: string;
  appId: AppId;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  minimized: boolean;
  maximized: boolean;
  payload?: {
    filePath?: string;
    initialDir?: string;
  };
}

export interface VFile {
  name: string;
  type: 'file' | 'folder';
  content?: string;
  children?: VFile[];
  date: string;
}

export interface MailMessage {
  id: string;
  from: string;
  to: string;
  subject: string;
  date: string;
  body: string;
  read: boolean;
}

export interface TapeRecord {
  id: string;
  title: string;
  year: number;
  genre: string;
  shelf: string;
  status: 'IN STOCK' | 'CHECKED OUT' | 'ON HOLD';
  dueDate?: string;
}

export interface TerminalEntry {
  id: number;
  kind: 'out' | 'cmd' | 'err' | 'sys';
  text: string;
}

export type WallpaperId = 'teal' | 'grid' | 'amber';
