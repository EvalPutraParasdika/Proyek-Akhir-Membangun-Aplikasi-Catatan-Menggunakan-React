import React from 'react';
import { showFormattedDate } from '../utils';

// tombol reusable
function NoteActionButton({ variant, onClick, children, testId }) {
  return (
    <button
      className={`note-item__${variant}-button`}
      type="button"
      onClick={onClick}
      data-testid={testId}
    >
      {children}
    </button>
  );
}

// helper highlight keyword
function highlightText(text, keyword) {
  if (!keyword) return text;

  const regex = new RegExp(`(${keyword})`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, index) =>
    part.toLowerCase() === keyword.toLowerCase()
      ? <mark key={index}>{part}</mark>
      : part
  );
}

function NoteItem({ note, onDelete, onArchive, keyword }) {
  return (
    <div
      className="note-item"
      data-testid="note-item"
      data-note-id={note?.id}
    >
      <div className="note-item__content" data-testid="note-item-content">
        
        {/* title + highlight */}
        <h3 className="note-item__title" data-testid="note-item-title">
          {highlightText(note.title, keyword)}
        </h3>

        {/* tanggal */}
        <p className="note-item__date" data-testid="note-item-date">
          {showFormattedDate(note.createdAt)}
        </p>

        {/* body + highlight */}
        <p className="note-item__body" data-testid="note-item-body">
          {highlightText(note.body, keyword)}
        </p>
      </div>

      <div className="note-item__action" data-testid="note-item-action">
        
        {/* delete */}
        <NoteActionButton
          variant="delete"
          onClick={() => onDelete(note.id)}
          testId="note-item-delete-button"
        >
          Delete
        </NoteActionButton>

        {/* archive */}
        <NoteActionButton
          variant="archive"
          onClick={() => onArchive(note.id)}
          testId="note-item-archive-button"
        >
          {note.archived ? 'Pindahkan' : 'Arsipkan'}
        </NoteActionButton>

      </div>
    </div>
  );
}

export default NoteItem;