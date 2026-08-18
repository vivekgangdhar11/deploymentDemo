import NoteItem from './NoteItem.jsx';

function NoteList({ notes, onEdit, onDelete }) {
  if (notes.length === 0) {
    return <p className="empty-state">No notes yet. Add your first note above.</p>;
  }

  return (
    <div className="note-grid">
      {notes.map((note) => (
        <NoteItem key={note._id} note={note} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default NoteList;
