import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Activity } from '@/hooks/useActivities';
import { AlertCircle } from 'lucide-react';

interface ActivityEditModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activity: Activity | null;
  onSave: (activity: Activity) => void;
  onDelete: (id: string) => void;
}

export function ActivityEditModal({
  open,
  onOpenChange,
  activity,
  onSave,
  onDelete,
}: ActivityEditModalProps) {
  const [formData, setFormData] = useState({
    activity: '',
    time: '',
    notes: '',
  });

  useEffect(() => {
    if (activity) {
      setFormData({
        activity: activity.activity,
        time: activity.time,
        notes: activity.notes || '',
      });
    }
  }, [activity, open]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.activity || !formData.time) {
      alert('Por favor, preencha o nome da atividade e o horário');
      return;
    }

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

  const handleDelete = () => {
    if (activity && confirm('Tem certeza que deseja deletar esta atividade?')) {
      onDelete(activity.id);
      onOpenChange(false);
    }
  };

  if (!activity) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Editar Atividade</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSave} className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex gap-2">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800">
              <strong>{activity.person}</strong> - {activity.day}
            </div>
          </div>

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
            <Label htmlFor="time">Horário</Label>
            <Input
              id="time"
              placeholder="08:30-10:00"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="text-base"
            />
            <p className="text-xs text-slate-500">Formato: HH:MM-HH:MM</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notas (Opcional)</Label>
            <Textarea
              id="notes"
              placeholder="ex: Levar roupa de banho, trazer lanche, telefone do instrutor..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="text-base resize-none"
              rows={4 as any}
            />
            <p className="text-xs text-slate-500">Adicione informações importantes sobre a atividade</p>
          </div>

          <DialogFooter className="gap-2 sm:gap-0 flex-col sm:flex-row">
            <Button 
              type="button" 
              variant="destructive" 
              onClick={handleDelete}
              className="w-full sm:w-auto"
            >
              Deletar
            </Button>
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
                className="flex-1 sm:flex-none bg-blue-600 hover:bg-blue-700"
              >
                Salvar
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
