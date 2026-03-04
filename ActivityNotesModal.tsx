import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Edit2, Trash2, Archive } from 'lucide-react';

interface ActivityData {
  id: string;
  day: string;
  time: string;
  activity: string;
  person: string;
  isDefault: boolean;
  notes?: string;
  allNotes?: string[];
}

interface ActivityNotesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activity: ActivityData | null;
  onEdit: () => void;
  onArchive: () => void;
  onDelete: () => void;
}

export function ActivityNotesModal({
  open,
  onOpenChange,
  activity,
  onEdit,
  onArchive,
  onDelete,
}: ActivityNotesModalProps) {
  if (!activity) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-lg">{activity.activity}</DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto space-y-4 pr-4">
          {/* Info Header */}
          <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-sm font-semibold text-slate-700">{activity.day}</div>
                <div className="text-lg font-bold text-slate-900">{activity.time}</div>
                <div className="text-sm text-slate-600 mt-1">{activity.person}</div>
              </div>