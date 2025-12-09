import React, { useState } from 'react';

function App() {
  const [notes, setNotes] = useState([]);
  const [currentNote, setCurrentNote] = useState('');
  const [currentNoteId, setCurrentNoteId] = useState(null);
  const [isNew, setIsNew] = useState(true);

  const addNote = () => {
    if (currentNote.trim()) {
      const newNote = {
        id: Date.now(),
        title: currentNote.slice(0, 20) || 'Новая запись',
        content: currentNote
      };
      setNotes([...notes, newNote]);
      setCurrentNoteId(newNote.id);
      setIsNew(false);
    }
  };

  const updateNote = () => {
    if (currentNoteId && currentNote.trim()) {
      setNotes(notes.map(note =>
        note.id === currentNoteId
          ? { ...note, content: currentNote, title: currentNote.slice(0, 20) || 'Новая запись' }
          : note
      ));
    }
  };

  const selectNote = (id) => {
    const note = notes.find(note => note.id === id);
    if (note) {
      setCurrentNoteId(id);
      setCurrentNote(note.content);
      setIsNew(false);
    }
  };

  const deleteNote = (id, e) => {
    e.stopPropagation();
    const updatedNotes = notes.filter(note => note.id !== id);
    setNotes(updatedNotes);
    if (currentNoteId === id) {
      setCurrentNote('');
      setCurrentNoteId(null);
      setIsNew(true);
    }
  };

  const createNewNote = () => {
    setCurrentNote('');
    setCurrentNoteId(null);
    setIsNew(true);
  };

  const handleTextChange = (e) => {
    setCurrentNote(e.target.value);
    if (!isNew && currentNoteId) {
      updateNote();
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <div style={{ width: '250px', borderRight: '1px solid #ccc' }}>
        <div style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
          <button onClick={createNewNote} style={{ width: '100%' }}>
            Новая запись
          </button>
        </div>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {notes.map(note => (
            <li
              key={note.id}
              onClick={() => selectNote(note.id)}
              style={{
                padding: '10px',
                borderBottom: '1px solid #eee',
                cursor: 'pointer',
                background: currentNoteId === note.id ? '#f0f0f0' : 'white'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{note.title}</span>
                <button onClick={(e) => deleteNote(note.id, e)}>×</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div style={{ flex: 1, padding: '20px' }}>
        <textarea
          value={currentNote}
          onChange={handleTextChange}
          placeholder={isNew ? "Начните писать новую запись..." : "Редактируйте запись..."}
          style={{ width: '100%', height: '100%', border: 'none', outline: 'none', fontSize: '16px', resize: 'none' }}
        />
        {isNew && currentNote.trim() && (
          <button onClick={addNote} style={{ position: 'absolute', bottom: '20px', right: '20px' }}>
            Сохранить
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
