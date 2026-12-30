import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppId, MailMessage, TapeRecord, TerminalEntry, VFile, WallpaperId, WindowState } from '../types';
import { INITIAL_FS, INITIAL_MAIL, INITIAL_TAPES } from '../data/seedData';

interface OsState {
  booted: boolean;
  windows: WindowState[];
  activeWindowId: string | null;
  topZ: number;
  startMenuOpen: boolean;
  crtEnabled: boolean;
  wallpaper: WallpaperId;
  soundEnabled: boolean;
  fs: VFile;
  mail: MailMessage[];
  tapes: TapeRecord[];
  terminalHistory: TerminalEntry[];
  cwd: string[];
}

const initialState: OsState = {
  booted: false,
  windows: [],
  activeWindowId: null,
  topZ: 10,
  startMenuOpen: false,
  crtEnabled: true,
  wallpaper: 'teal',
  soundEnabled: true,
  fs: INITIAL_FS,
  mail: INITIAL_MAIL,
  tapes: INITIAL_TAPES,
  terminalHistory: [
    { id: 1, kind: 'sys', text: "TapeDeck OS '95 [Version 1.4.95] — Starlight Video Front Desk" },
    { id: 2, kind: 'out', text: 'Type HELP for available commands.' },
  ],
  cwd: [],
};

const APP_DEFAULTS: Record<AppId, { title: string; width: number; height: number }> = {
  explorer: { title: 'File Explorer — C:\\', width: 560, height: 390 },
  terminal: { title: 'DOS Terminal', width: 620, height: 400 },
  mail: { title: 'StarMail 95 — Inbox', width: 660, height: 420 },
  catalog: { title: 'Tape Catalog — VHS Inventory', width: 680, height: 400 },
  notepad: { title: 'Notepad', width: 480, height: 360 },
  settings: { title: 'Display & System Settings', width: 420, height: 320 },
  about: { title: "About TapeDeck OS '95", width: 400, height: 290 },
};

export function findNode(root: VFile, parts: string[]): VFile | null {
  let curr: VFile = root;
  for (const part of parts) {
    if (!part) continue;
    const next = curr.children?.find((c) => c.name.toLowerCase() === part.toLowerCase());
    if (!next) return null;
    curr = next;
  }
  return curr;
}

const osSlice = createSlice({
  name: 'os',
  initialState,
  reducers: {
    finishBoot(state) {
      state.booted = true;
      // Open a welcoming starter window layout
      const z1 = state.topZ + 1;
      const z2 = state.topZ + 2;
      state.topZ = z2;
      state.windows = [
        {
          id: 'win-mail-1',
          appId: 'mail',
          title: APP_DEFAULTS.mail.title,
          x: 150,
          y: 44,
          width: 660,
          height: 410,
          zIndex: z1,
          minimized: false,
          maximized: false,
        },
        {
          id: 'win-notepad-readme',
          appId: 'notepad',
          title: 'Notepad — README.TXT',
          x: 260,
          y: 120,
          width: 470,
          height: 330,
          zIndex: z2,
          minimized: false,
          maximized: false,
          payload: { filePath: 'README.TXT' },
        },
      ];
      state.activeWindowId = 'win-notepad-readme';
    },
    toggleStartMenu(state, action: PayloadAction<boolean | undefined>) {
      state.startMenuOpen = action.payload !== undefined ? action.payload : !state.startMenuOpen;
    },
    openApp(state, action: PayloadAction<{ appId: AppId; payload?: WindowState['payload'] }>) {
      const { appId, payload } = action.payload;
      state.startMenuOpen = false;

      // Single-instance reuse for non-notepad apps
      if (appId !== 'notepad') {
        const existing = state.windows.find((w) => w.appId === appId);
        if (existing) {
          existing.minimized = false;
          state.topZ += 1;
          existing.zIndex = state.topZ;
          state.activeWindowId = existing.id;
          return;
        }
      } else if (payload?.filePath) {
        const existing = state.windows.find(
          (w) => w.appId === 'notepad' && w.payload?.filePath === payload.filePath,
        );
        if (existing) {
          existing.minimized = false;
          state.topZ += 1;
          existing.zIndex = state.topZ;
          state.activeWindowId = existing.id;
          return;
        }
      }

      const def = APP_DEFAULTS[appId];
      const offset = (state.windows.length % 6) * 26;
      const id = `win-${appId}-${Date.now()}`;
      state.topZ += 1;

      const fileLabel = payload?.filePath ? ` — ${payload.filePath.split('/').pop()}` : '';
      state.windows.push({
        id,
        appId,
        title: `${def.title}${appId === 'notepad' ? fileLabel : ''}`,
        x: Math.min(130 + offset, Math.max(40, window.innerWidth - def.width - 20)),
        y: Math.min(34 + offset, Math.max(20, window.innerHeight - def.height - 60)),
        width: Math.min(def.width, window.innerWidth - 24),
        height: Math.min(def.height, window.innerHeight - 64),
        zIndex: state.topZ,
        minimized: false,
        maximized: false,
        payload,
      });
      state.activeWindowId = id;
    },
    focusWindow(state, action: PayloadAction<string>) {
      const win = state.windows.find((w) => w.id === action.payload);
      if (!win) return;
      win.minimized = false;
      state.topZ += 1;
      win.zIndex = state.topZ;
      state.activeWindowId = win.id;
      state.startMenuOpen = false;
    },
    closeWindow(state, action: PayloadAction<string>) {
      state.windows = state.windows.filter((w) => w.id !== action.payload);
      if (state.activeWindowId === action.payload) {
        const remaining = state.windows.filter((w) => !w.minimized).sort((a, b) => b.zIndex - a.zIndex);
        state.activeWindowId = remaining[0]?.id ?? null;
      }
    },
    minimizeWindow(state, action: PayloadAction<string>) {
      const win = state.windows.find((w) => w.id === action.payload);
      if (!win) return;
      win.minimized = true;
      if (state.activeWindowId === action.payload) {
        const remaining = state.windows.filter((w) => !w.minimized).sort((a, b) => b.zIndex - a.zIndex);
        state.activeWindowId = remaining[0]?.id ?? null;
      }
    },
    toggleMaximizeWindow(state, action: PayloadAction<string>) {
      const win = state.windows.find((w) => w.id === action.payload);
      if (!win) return;
      win.maximized = !win.maximized;
      state.topZ += 1;
      win.zIndex = state.topZ;
      state.activeWindowId = win.id;
    },
    moveWindow(state, action: PayloadAction<{ id: string; x: number; y: number }>) {
      const win = state.windows.find((w) => w.id === action.payload.id);
      if (!win || win.maximized) return;
      win.x = action.payload.x;
      win.y = Math.max(0, action.payload.y);
    },
    toggleCrt(state) {
      state.crtEnabled = !state.crtEnabled;
    },
    toggleSound(state) {
      state.soundEnabled = !state.soundEnabled;
    },
    setWallpaper(state, action: PayloadAction<WallpaperId>) {
      state.wallpaper = action.payload;
    },
    markMailRead(state, action: PayloadAction<string>) {
      const msg = state.mail.find((m) => m.id === action.payload);
      if (msg) msg.read = true;
    },
    sendMail(state, action: PayloadAction<{ to: string; subject: string; body: string }>) {
      const now = new Date();
      const stamp = `08/14/95 ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      state.mail.unshift({
        id: `m-${Date.now()}`,
        from: 'counter2@starlightvideo.local',
        to: action.payload.to,
        subject: action.payload.subject,
        date: stamp,
        body: action.payload.body,
        read: true,
      });
    },
    updateFileContent(state, action: PayloadAction<{ path: string; content: string }>) {
      const parts = action.payload.path.split('/').filter(Boolean);
      const node = findNode(state.fs, parts);
      if (node && node.type === 'file') {
        node.content = action.payload.content;
      }
    },
    cycleTapeStatus(state, action: PayloadAction<string>) {
      const tape = state.tapes.find((t) => t.id === action.payload);
      if (!tape) return;
      const order: TapeRecord['status'][] = ['IN STOCK', 'CHECKED OUT', 'ON HOLD'];
      const next = order[(order.indexOf(tape.status) + 1) % order.length];
      tape.status = next;
      tape.dueDate = next === 'CHECKED OUT' ? '08/17/95' : undefined;
    },
    pushTerminalLines(state, action: PayloadAction<Omit<TerminalEntry, 'id'>[]>) {
      let nextId = (state.terminalHistory[state.terminalHistory.length - 1]?.id ?? 0) + 1;
      for (const entry of action.payload) {
        state.terminalHistory.push({ id: nextId++, ...entry });
      }
    },
    clearTerminal(state) {
      state.terminalHistory = [];
    },
    setCwd(state, action: PayloadAction<string[]>) {
      state.cwd = action.payload;
    },
  },
});

export const {
  finishBoot,
  toggleStartMenu,
  openApp,
  focusWindow,
  closeWindow,
  minimizeWindow,
  toggleMaximizeWindow,
  moveWindow,
  toggleCrt,
  toggleSound,
  setWallpaper,
  markMailRead,
  sendMail,
  updateFileContent,
  cycleTapeStatus,
  pushTerminalLines,
  clearTerminal,
  setCwd,
} = osSlice.actions;

export default osSlice.reducer;
