import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Activity } from '@/hooks/useActivities';
import { X } from 'lucide-react';

interface ActivityFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (activity: Omit<Activity, 'id'>) => void;
  initialData?: Activity | null;
  mode: 'add' | 'edit';
}

const days = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'];
const people = ['Adinei', 'Carol', 'Vitória', 'Helena', 'Vitória & Helena'];

export function ActivityFormModal({
  open,
  onOpenChange,
  onSubmit,
  initialData,
  mode,
}: ActivityFormModalProps) {
  const [formData, setFormData] = useState({
    day: '',
    time: '',
    activity: '',
    person: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        day: initialData.day,
        time: initialData.time,
        activity: initialData.activity,
        person: initialData.person,
      });
    } else {
      setFormData({
        day: '',
        time: '',
        activity: '',
        person: '',
      });
    }