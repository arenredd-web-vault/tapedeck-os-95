import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { clearTerminal, findNode, pushTerminalLines, setCwd } from '../../store/osSlice';

export const TerminalApp: React.FC = () => {
  const dispatch = useDispatch();
  const { terminalHistory, cwd, fs, tapes, mail } = useSelector((s: RootState) => s.os);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const promptPath = `C:\\${cwd.join('\\')}>`;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalHistory]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    dispatch(pushTerminalLines([{ kind: 'cmd', text: `${promptPath} ${trimmed}` }]));

    const [cmdRaw, ...rest] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toUpperCase();
    const arg = rest.join(' ');

    switch (cmd) {
      case 'HELP':
        dispatch(
          pushTerminalLines([
            {
              kind: 'out',
              text: [
                'AVAILABLE COMMANDS:',
                '  HELP          Show this help list',
                '  DIR / LS      List files in current directory',
                '  CD <folder>   Change directory (CD .. to go up)',
                '  CAT <file>    Display contents of a text file',
                '  TAPES         Summarize VHS inventory status',
                '  STATUS        Show front-desk station diagnostics',
                '  WHOAMI        Display current operator identity',
                '  DATE          Show system date',
                '  ECHO <text>   Print text to console',
                '  CLS / CLEAR   Clear terminal screen',
              ].join('\n'),
            },
          ]),
        );
        break;
      case 'DIR':
      case 'LS': {
        const node = findNode(fs, cwd);
        if (!node || !node.children) {
          dispatch(pushTerminalLines([{ kind: 'err', text: 'Directory not found.' }]));
          break;
        }
        const rows = node.children.map((c) =>
          c.type === 'folder' ? `  <DIR>     ${c.date}  ${c.name}` : `  <FILE>    ${c.date}  ${c.name}`,
        );
        dispatch(pushTerminalLines([{ kind: 'out', text: `Directory of C:\\${cwd.join('\\')}\n${rows.join('\n')}` }]));
        break;
      }
      case 'CD': {
        if (!arg || arg === '\\' || arg === '/') {
          dispatch(setCwd([]));
          break;
        }
        if (arg === '..') {
          dispatch(setCwd(cwd.slice(0, -1)));
          break;
        }
        const target = [...cwd, arg];
        const node = findNode(fs, target);
        if (node && node.type === 'folder') {
          dispatch(setCwd(cwd.concat(node.name)));
        } else {
          dispatch(pushTerminalLines([{ kind: 'err', text: `Folder not found: ${arg}` }]));
        }
        break;
      }
      case 'CAT':
      case 'TYPE': {
        if (!arg) {
          dispatch(pushTerminalLines([{ kind: 'err', text: 'Usage: CAT <filename>' }]));
          break;
        }
        const node = findNode(fs, [...cwd, arg]);
        if (node && node.type === 'file') {
          dispatch(pushTerminalLines([{ kind: 'out', text: node.content ?? '' }]));
        } else {
          dispatch(pushTerminalLines([{ kind: 'err', text: `File not found: ${arg}` }]));
        }
        break;
      }
      case 'TAPES': {
        const inStock = tapes.filter((t) => t.status === 'IN STOCK').length;
        const out = tapes.filter((t) => t.status === 'CHECKED OUT').length;
        const hold = tapes.filter((t) => t.status === 'ON HOLD').length;
        dispatch(
          pushTerminalLines([
            {
              kind: 'out',
              text: `STARLIGHT VIDEO INVENTORY SUMMARY\n  IN STOCK    : ${inStock}\n  CHECKED OUT : ${out}\n  ON HOLD     : ${hold}\n  TOTAL       : ${tapes.length}`,
            },
          ]),
        );
        break;
      }
      case 'STATUS': {
        const unread = mail.filter((m) => !m.read).length;
        dispatch(
          pushTerminalLines([
            {
              kind: 'sys',
              text: `STATION SV-PC-04 OK\n  MEMORY : 16,384 KB OK\n  MODEM  : COM2 @ 14400 BPS (IDLE)\n  MAIL   : ${unread} unread message(s)\n  SHELF Z: 1 unlabeled cassette pending review`,
            },
          ]),
        );
        break;
      }
      case 'WHOAMI':
        dispatch(pushTerminalLines([{ kind: 'out', text: 'counter2@starlightvideo.local (Night Shift Operator)' }]));
        break;
      case 'DATE':
        dispatch(pushTerminalLines([{ kind: 'out', text: 'Monday, August 14, 1995' }]));
        break;
      case 'ECHO':
        dispatch(pushTerminalLines([{ kind: 'out', text: arg }]));
        break;
      case 'CLS':
      case 'CLEAR':
        dispatch(clearTerminal());
        break;
      default:
        dispatch(pushTerminalLines([{ kind: 'err', text: `Bad command or file name: ${cmdRaw}. Type HELP.` }]));
    }
  };

  return (
    <div className="terminal-app" onClick={() => inputRef.current?.focus()}>
      <div className="terminal-output">
        {terminalHistory.map((entry) => (
          <div key={entry.id} className={`terminal-line ${entry.kind}`}>
            {entry.text}
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <form
        className="terminal-input-row"
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
          setInput('');
        }}
      >
        <span>{promptPath}</span>
        <input
          ref={inputRef}
          className="terminal-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoFocus
          spellCheck={false}
          autoComplete="off"
        />
      </form>
    </div>
  );
};
