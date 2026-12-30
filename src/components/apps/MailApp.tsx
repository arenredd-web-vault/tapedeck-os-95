import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { markMailRead, sendMail } from '../../store/osSlice';

export const MailApp: React.FC = () => {
  const dispatch = useDispatch();
  const mail = useSelector((s: RootState) => s.os.mail);
  const [selectedId, setSelectedId] = useState<string>(mail[0]?.id ?? '');
  const [composing, setComposing] = useState(false);
  const [to, setTo] = useState('maya@starlightvideo.local');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  const selected = mail.find((m) => m.id === selectedId) ?? mail[0];

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setComposing(false);
    dispatch(markMailRead(id));
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !body.trim()) return;
    dispatch(sendMail({ to, subject, body }));
    setSubject('');
    setBody('');
    setComposing(false);
  };

  return (
    <div className="mail-app">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, overflow: 'hidden' }}>
        <button className="retro-btn" onClick={() => setComposing(true)}>
          + New Note
        </button>
        <div className="mail-list bevel-in" style={{ flex: 1 }}>
          {mail.map((m) => (
            <button
              key={m.id}
              className={`mail-item ${!m.read ? 'unread' : ''} ${!composing && selected?.id === m.id ? 'active' : ''}`}
              onClick={() => handleSelect(m.id)}
            >
              <div className="mail-item-meta">
                <span>{m.from.split('@')[0]}</span>
                <span>{m.date.split(' ')[0]}</span>
              </div>
              <div>{m.subject}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="mail-reader bevel-in">
        {composing ? (
          <form onSubmit={handleSend} style={{ display: 'flex', flexDirection: 'column', gap: 8, height: '100%' }}>
            <strong>Compose Internal Message</strong>
            <label style={{ fontSize: 11 }}>
              To:
              <input
                className="bevel-in"
                style={{ width: '100%', padding: '4px 6px', marginTop: 2, fontFamily: 'inherit' }}
                value={to}
                onChange={(e) => setTo(e.target.value)}
              />
            </label>
            <label style={{ fontSize: 11 }}>
              Subject:
              <input
                className="bevel-in"
                style={{ width: '100%', padding: '4px 6px', marginTop: 2, fontFamily: 'inherit' }}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Shift update..."
              />
            </label>
            <textarea
              className="bevel-in"
              style={{ flex: 1, padding: 8, fontFamily: 'inherit', fontSize: 12, resize: 'none' }}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your note here..."
            />
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
              <button type="button" className="retro-btn" onClick={() => setComposing(false)}>
                Cancel
              </button>
              <button type="submit" className="retro-btn">
                Send
              </button>
            </div>
          </form>
        ) : selected ? (
          <>
            <div className="mail-headers">
              <div>
                <strong>From:</strong> {selected.from}
              </div>
              <div>
                <strong>To:</strong> {selected.to}
              </div>
              <div>
                <strong>Date:</strong> {selected.date}
              </div>
              <div>
                <strong>Subject:</strong> {selected.subject}
              </div>
            </div>
            <div className="mail-body">{selected.body}</div>
          </>
        ) : (
          <div>Select a message to read.</div>
        )}
      </div>
    </div>
  );
};
