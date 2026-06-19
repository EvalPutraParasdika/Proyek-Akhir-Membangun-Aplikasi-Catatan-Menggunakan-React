import React from 'react';
import NoteItem from './NoteItem';

function NotesList({ 
  notes, 
  onDelete, 
  onArchive, 
  keyword = '',
  dataTestId = 'notes-list' 
}) {
  
  // cek ada data atau tidak
  const hasNotes = notes && notes.length > 0;

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        <p
          className="notes-list__empty-message"
          data-testid={`${dataTestId}-empty`}
        >
          Tidak ada catatan
        </p>
      </div>
    );
  }

  // group by bulan-tahun
  const groupedNotes = notes.reduce((groups, note) => {
    const date = new Date(note.createdAt);
    const key = `${date.getFullYear()}-${date.getMonth()}`;

    if (!groups[key]) {
      groups[key] = [];
    }

    groups[key].push(note);
    return groups;
  }, {});

  return (
    <div className="notes-list" data-testid={dataTestId}>
      {Object.entries(groupedNotes).map(([key, group]) => {
        const date = new Date(group[0].createdAt);
        const label = date.toLocaleString('id-ID', {
          month: 'long',
          year: 'numeric',
        });

        return (
          <section className="notes-group" key={key}>
            <h3>{label}</h3>

            {group.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                onDelete={onDelete}
                onArchive={onArchive}
                keyword={keyword}
              />
            ))}
          </section>
        );
      })}
    </div>
  );
}

export default NotesList;