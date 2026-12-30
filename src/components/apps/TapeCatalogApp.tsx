import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { cycleTapeStatus } from '../../store/osSlice';

export const TapeCatalogApp: React.FC = () => {
  const dispatch = useDispatch();
  const tapes = useSelector((s: RootState) => s.os.tapes);
  const [query, setQuery] = useState('');

  const filtered = tapes.filter(
    (t) =>
      t.title.toLowerCase().includes(query.toLowerCase()) ||
      t.id.toLowerCase().includes(query.toLowerCase()) ||
      t.genre.toLowerCase().includes(query.toLowerCase()),
  );

  const badgeClass = (status: string) =>
    status === 'IN STOCK' ? 'badge badge-in' : status === 'CHECKED OUT' ? 'badge badge-out' : 'badge badge-hold';

  return (
    <div className="catalog-app">
      <div className="catalog-toolbar">
        <input
          className="catalog-input bevel-in"
          placeholder="Search title, ID, or genre..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <span style={{ alignSelf: 'center', fontSize: 11 }}>{filtered.length} tapes</span>
      </div>

      <div className="catalog-table-wrap bevel-in">
        <table className="catalog-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Year</th>
              <th>Genre</th>
              <th>Shelf</th>
              <th>Status (Click to toggle)</th>
              <th>Due</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>
                  <strong>{t.title}</strong>
                </td>
                <td>{t.year}</td>
                <td>{t.genre}</td>
                <td>{t.shelf}</td>
                <td>
                  <button
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                    onClick={() => dispatch(cycleTapeStatus(t.id))}
                    title="Click to cycle status"
                  >
                    <span className={badgeClass(t.status)}>{t.status}</span>
                  </button>
                </td>
                <td>{t.dueDate ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
