import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TimeRangePickerScroll } from './TimeRangePickerScroll';
import { useDateNotes } from '@/hooks/useDateNotes';
import { AlertCircle, Trash2, Plus } from 'lucide-react';

interface ActivityData {
  id: string;
  day: string;
  time: string;
  activity: string;
  person: string;
  isDefault: boolean;
  notes?: string;
}

interface UniversalActivityModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activity: ActivityData | null;
  onSave: (activity: ActivityData) => void;
  onDelete?: (id: string) => void;
}

export function UniversalActivityModal({
  open,
  onOpenChange,
  activity,
  onSave,
  onDelete,
}: UniversalActivityModalProps) {
  const { notes, addNote, updateNote, deleteNote, getNotesByActivityAndDayOfWeek } = useDateNotes();
  const [formData, setFormData] = useState({
    activity: '',
    time: '',
    notes: '',
  });
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [dateNoteText, setDateNoteText] = useState<string>('');
  const [futureNotes, setFutureNotes] = useState<any[]>([]);

  const handleTimeChange = useCallback((time: string) => {
    setFormData(prev => ({ ...prev, time }));
  }, []);

  useEffect(() => {
    if (activity && open) {
      setFormData({
        activity: activity.activity,
        time: activity.time,
        notes: activity.notes || '',
      });
      setSelectedDate('');
      setDateNoteText('');
      
      // Carregar notas futuras para este dia da semana
      const dayNotes = getNotesByActivityAndDayOfWeek(activity.id, activity.day);
      setFutureNotes(dayNotes);
    }
  }, [activity, open]);

  const handleSave = (e: React.FormEvent) => {
    console.log('handleSave chamado');
    e.preventDefault();
    
    if (!formData.activity || !formData.time) {
      alert('Por favor, preencha o nome da atividade e o horário');
      return;
    }

    console.log('Chamando onSave com:', { ...activity, activity: formData.activity, time: formData.time, notes: formData.notes });
    if (activity) {
      onSave({
        ...activity,
        activity: formData.activity,
        time: formData.time,
        notes: formData.notes,
      });
    }

    onOpenChange(false);
  };

  const handleAddDateNote = () => {
    if (!selectedDate || !dateNoteText.trim()) {
      alert('Por favor, selecione uma data e adicione uma nota');
      return;
    }

    if (activity) {
      // A data já está no formato correto (YYYY-MM-DD local)
      addNote({
        date: selectedDate,
        dayOfWeek: activity.day,
        activityId: activity.id,
        notes: dateNoteText,
      });

      setDateNoteText('');
      setSelectedDate('');
      
      // Recarregar notas
      const dayNotes = getNotesByActivityAndDayOfWeek(activity.id, activity.day);
      setFutureNotes(dayNotes);
    }
  };

  const handleDeleteDateNote = (noteId: string) => {
    if (confirm('Tem certeza que deseja deletar esta nota?')) {
      deleteNote(noteId);
      
      // Recarregar notas
      if (activity) {
        const dayNotes = getNotesByActivityAndDayOfWeek(activity.id, activity.day);
        setFutureNotes(dayNotes);
      }
    }
  };

  const handleDelete = () => {
    if (activity && onDelete && confirm('Tem certeza que deseja deletar esta atividade?')) {
      onDelete(activity.id);
      onOpenChange(false);
    }
  };

  if (!activity) return null;

  // Função para converter data local para YYYY-MM-DD sem timezone
  const getLocalDateString = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Gerar datas futuras para o mesmo dia da semana (próximos 3 meses)
  const today = new Date();
  const futureDates: { date: string; label: string }[] = [];
  
  const dayMap: { [key: string]: number } = {
    'Segunda': 1,
    'Terça': 2,
    'Quarta': 3,
    'Quinta': 4,
    'Sexta': 5,
  };

  const targetDay = dayMap[activity.day] || 1;
  
  for (let i = 0; i < 90; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    
    if (date.getDay() === targetDay) {
      const dateStr = getLocalDateString(date);
      const label = date.toLocaleDateString('pt-BR', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
      futureDates.push({ date: dateStr, label });
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Editar Atividade</DialogTitle>
        </DialogHeader>
        
        <Tabs defaultValue="details" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="details">Detalhes</TabsTrigger>
            <TabsTrigger value="notes">Notas por Data</TabsTrigger>
          </TabsList>

          {/* Aba de Detalhes */}
          <TabsContent value="details" className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex gap-2">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-800">
                <strong>{activity.person}</strong> - {activity.day}
                {activity.isDefault && <span className="ml-2 text-xs bg-blue-200 px-2 py-1 rounded">Padrão</span>}
              </div>
            </div>

            <form id="activity-edit-form" onSubmit={handleSave} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="activity">Nome da Atividade</Label>
                <Input
                  id="activity"
                  placeholder="ex: Natação, Inglês, Música"
                  value={formData.activity}
                  onChange={(e) => setFormData({ ...formData, activity: e.target.value })}
                  className="text-base"
                />
              </div>

              <div className="space-y-2">
                <Label>Horário</Label>
                <TimeRangePickerScroll
                  value={formData.time}
                  onChange={handleTimeChange}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notas Gerais (Opcional)</Label>
                <Textarea
                  id="notes"
                  placeholder="ex: Levar roupa de banho, trazer lanche, telefone do instrutor..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="text-base resize-none"
                  rows={3}
                />
                <p className="text-xs text-slate-500">Notas que se aplicam a todas as ocorrências desta atividade</p>
              </div>

              <DialogFooter className="gap-2 sm:gap-0 flex-col sm:flex-row">
                {!activity.isDefault && onDelete && (
                  <Button 
                    type="button" 
                    variant="destructive" 
                    onClick={handleDelete}
                    className="w-full sm:w-auto"
                  >
                    Deletar Atividade
                  </Button>
                )}
                <div className="flex gap-2 w-full sm:w-auto">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => onOpenChange(false)}
                    className="flex-1 sm:flex-none"
                  >
                    Cancelar
                  </Button>
                  <Button 
                    type="submit" 
                    form="activity-edit-form"
                    className="flex-1 sm:flex-none bg-blue-600 hover:bg-blue-700"
                  >
                    Salvar
                  </Button>
                </div>
              </DialogFooter>
            </form>
          </TabsContent>

          {/* Aba de Notas por Data */}
          <TabsContent value="notes" className="space-y-4">
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <p className="text-sm text-amber-800">
                Adicione notas específicas para cada {activity.day.toLowerCase()} do ano. Útil para lembretes especiais, mudanças temporárias, etc.
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="date-select">Selecione uma data</Label>
                <select
                  id="date-select"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">-- Escolha uma data --</option>
                  {futureDates.map((d) => (
                    <option key={d.date} value={d.date}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="date-note">Nota para esta data</Label>
                <Textarea
                  id="date-note"
                  placeholder="ex: Feriado - sem aula, Passeio especial, Aula cancelada..."
                  value={dateNoteText}
                  onChange={(e) => setDateNoteText(e.target.value)}
                  className="text-base resize-none"
                  rows={3}
                />
              </div>

              <Button 
                onClick={handleAddDateNote}
                className="w-full bg-green-600 hover:bg-green-700 gap-2"
              >
                <Plus className="w-4 h-4" />
                Adicionar Nota
              </Button>
            </div>

            {/* Lista de notas existentes */}
            {futureNotes.length > 0 && (
              <div className="space-y-3 mt-6">
                <h4 className="font-semibold text-slate-900">Notas Registradas</h4>
                {futureNotes.map((note) => (
                  <div key={note.id} className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <div className="text-sm font-medium text-slate-700">
                        {(() => {
                          // Parsear data no formato YYYY-MM-DD sem timezone
                          const [year, month, day] = note.date.split('-');
                          const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
                          return date.toLocaleDateString('pt-BR', { 
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          });
                        })()}
                      </div>
                      <button
                        onClick={() => handleDeleteDateNote(note.id)}
                        className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                        title="Deletar nota"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-sm text-slate-600">{note.notes}</p>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
