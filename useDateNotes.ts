import { useState, useEffect } from 'react';

export interface DateNote {
  id: string;
  date: string; // YYYY-MM-DD
  dayOfWeek: string; // Segunda, Terça, etc
  activityId: string;
  notes: string;
}

export function useDateNotes() {
  const [notes, setNotes] = useState<DateNote[]>([]);

  // Carregar notas do localStorage
  useEffect(() => {
    const stored = localStorage.getItem('familyScheduleNotes');
    if (stored) {
      try {
        setNotes(JSON.parse(stored));
      } catch (e) {
        console.error('Erro ao carregar notas:', e);
      }
    }
  }, []);

  // Salvar notas no localStorage
  const saveNotes = (updatedNotes: DateNote[]) => {
    setNotes(updatedNotes);
    localStorage.setItem('familyScheduleNotes', JSON.stringify(updatedNotes));
  };

  const addNote = (dateNote: Omit<DateNote, 'id'>) => {
    const newNote: DateNote = {
      ...dateNote,
      id: `note-${Date.now()}`,
    };
    saveNotes([...notes, newNote]);
    return newNote;
  };

  const updateNote = (id: string, updates: Partial<DateNote>) => {
    const updated = notes.map(note => 
      note.id === id ? { ...note, ...updates } : note
    );
    saveNotes(updated);
  };

  const deleteNote = (id: string) => {
    saveNotes(notes.filter(note => note.id !== id));
  };

  const getNotesByActivityAndDate = (activityId: string, date: string) => {
    return notes.find(n => n.activityId === activityId && n.date === date);
  };

  const getNotesByActivityAndDayOfWeek = (activityId: string, dayOfWeek: string) => {
    return notes.filter(n => n.activityId === activityId && n.dayOfWeek === dayOfWeek);
  };

  return {
    notes,
    addNote,
    updateNote,
    deleteNote,
    getNotesByActivityAndDate,
    getNotesByActivityAndDayOfWeek,
  };
}
