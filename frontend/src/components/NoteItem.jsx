function NoteItem({ note, onEdit, onDelete }) {
  const formattedDate = new Date(note.updatedAt).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <div className="note-card">
      <h3>{note.title}</h3>
      {note.content && <p>{note.content}</p>}
      <div className="note-card-footer">
        <span className="note-date">{formattedDate}</span>
        <div className="note-card-actions">
          <button className="link-btn" onClick={() => onEdit(note)}>
            Edit
          </button>
          <button className="link-btn danger" onClick={() => onDelete(note._id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default NoteItem;
