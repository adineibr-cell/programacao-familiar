import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertCircle, Clock, Users, Plus, Edit2, Trash2, StickyNote } from "lucide-react";
import { useActivities, type Activity } from '@/hooks/useActivities';
import { useDateNotes } from '@/hooks/useDateNotes';
import { useDefaultActivityOverrides } from '@/hooks/useDefaultActivityOverrides';
import { ActivityFormModal } from '@/components/ActivityFormModal';
import { UniversalActivityModal } from '@/components/UniversalActivityModal';
import { ActivityNotesModal } from '@/components/ActivityNotesModal';

interface TimeSlot {
  day: string;
  time: string;
  activity: string;
  person: string;
  color: string;
  type: "class" | "free" | "alert";
}

interface AvailableSlot {
  day: string;
  time: string;
  duration: string;
  available_with: string;
  quality: "excellent" | "good" | "limited";
}

const defaultSchedule: TimeSlot[] = [
  // SEGUNDA-FEIRA
  { day: "Segunda", time: "08:30-11:30", activity: "Prática Extensionista PNE", person: "Adinei", color: "bg-blue-100 border-blue-300", type: "class" },
  { day: "Segunda", time: "13:30-18:00", activity: "Aulas na escola", person: "Vitória & Helena", color: "bg-yellow-100 border-yellow-300", type: "class" },
  { day: "Segunda", time: "19:00-22:00", activity: "Estágio Integrado II", person: "Adinei", color: "bg-blue-100 border-blue-300", type: "class" },

  // TERÇA-FEIRA
  { day: "Terça", time: "08:30-11:30", activity: "Implanto (a partir de P2)", person: "Adinei", color: "bg-blue-100 border-blue-300", type: "class" },
  { day: "Terça", time: "13:30-16:30", activity: "Farmacologia Aplicada à Odontologia", person: "Carol", color: "bg-pink-100 border-pink-300", type: "class" },
  { day: "Terça", time: "13:30-18:00", activity: "Aulas na escola", person: "Vitória & Helena", color: "bg-yellow-100 border-yellow-300", type: "class" },
  { day: "Terça", time: "17:30-20:30", activity: "Estágio Integrado II", person: "Adinei", color: "bg-blue-100 border-blue-300", type: "class" },
  { day: "Terça", time: "19:00-22:00", activity: "Bioquímica", person: "Carol", color: "bg-pink-100 border-pink-300", type: "class" },

  // QUARTA-FEIRA
  { day: "Quarta", time: "08:30-11:30", activity: "TCC I", person: "Adinei", color: "bg-blue-100 border-blue-300", type: "class" },
  { day: "Quarta", time: "13:00-16:00", activity: "Introdução à Odontologia e Acompanhamento Clínico - P1", person: "Carol", color: "bg-pink-100 border-pink-300", type: "class" },
  { day: "Quarta", time: "13:30-18:00", activity: "Aulas na escola", person: "Vitória & Helena", color: "bg-yellow-100 border-yellow-300", type: "class" },
  { day: "Quarta", time: "14:30-17:30", activity: "Odonto Hospitalar", person: "Adinei", color: "bg-blue-100 border-blue-300", type: "class" },
  { day: "Quarta", time: "16:00-19:00", activity: "Genética e Biologia Celular", person: "Carol", color: "bg-pink-100 border-pink-300", type: "class" },
  { day: "Quarta", time: "17:30-20:30", activity: "Odontologia Legal e Harmonização", person: "Adinei", color: "bg-blue-100 border-blue-300", type: "class" },
  { day: "Quarta", time: "LOGÍSTICA", activity: "Adinei leva Carol e deixa meninas na escola", person: "Transporte", color: "bg-red-100 border-red-300", type: "alert" },

  // QUINTA-FEIRA
  { day: "Quinta", time: "13:00-16:00", activity: "Materiais Odontológicos", person: "Carol", color: "bg-pink-100 border-pink-300", type: "class" },
  { day: "Quinta", time: "13:30-18:00", activity: "Aulas na escola", person: "Vitória & Helena", color: "bg-yellow-100 border-yellow-300", type: "class" },
  { day: "Quinta", time: "19:00-22:00", activity: "Estágio Integrado II", person: "Adinei", color: "bg-blue-100 border-blue-300", type: "class" },
  { day: "Quinta", time: "19:00-22:00", activity: "Anatomia Humana - Fisiologia Humana", person: "Carol", color: "bg-pink-100 border-pink-300", type: "class" },

  // SEXTA-FEIRA
  { day: "Sexta", time: "08:30-13:30", activity: "Disponível para atividades", person: "Adinei", color: "bg-green-100 border-green-300", type: "free" },
  { day: "Sexta", time: "13:30-18:00", activity: "Aulas na escola", person: "Vitória & Helena", color: "bg-yellow-100 border-yellow-300", type: "class" },
  { day: "Sexta", time: "18:00+", activity: "Disponível para atividades", person: "Ambos os pais", color: "bg-green-100 border-green-300", type: "free" },
];

const availableSlots: AvailableSlot[] = [
  { day: "Quinta-feira", time: "08:30-13:00", duration: "4h 30min", available_with: "Adinei", quality: "excellent" },
  { day: "Sexta-feira", time: "08:30-13:30", duration: "5h", available_with: "Adinei", quality: "excellent" },
  { day: "Sexta-feira", time: "18:00+", duration: "Variável", available_with: "Ambos os pais", quality: "excellent" },
  { day: "Quinta-feira", time: "16:00-18:00", duration: "2h", available_with: "Carol", quality: "good" },
  { day: "Terça-feira", time: "11:30-13:30", duration: "2h", available_with: "Adinei", quality: "good" },
  { day: "Quarta-feira", time: "11:30-13:00", duration: "1h 30min", available_with: "Adinei", quality: "limited" },
];

const days = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];

interface ScheduleSlot extends TimeSlot {
  id: string;
  isDefault: boolean;
  notes?: string;
  generalNotes?: string;
  dateNotes?: string;
}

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

export default function Home() {
  const { activities, addActivity, updateActivity, deleteActivity, getActivitiesByDay } = useActivities();
  const { getNotesByActivityAndDayOfWeek } = useDateNotes();
  const { updateDefaultActivity, getDefaultActivityOverride } = useDefaultActivityOverrides();
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [notesModalOpen, setNotesModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<ActivityData | null>(null);
  const [today] = useState(new Date());
  const [filters, setFilters] = useState({
    adinei: true,
    carol: true,
    meninas: true,
    logistica: true,
    disponivel: true,
  });

  // Função para converter data local para YYYY-MM-DD sem timezone
  const getLocalDateString = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const getColorForPerson = (person: string): string => {
    if (person === 'Adinei') return 'bg-blue-100 border-blue-300';
    if (person === 'Carol') return 'bg-pink-100 border-pink-300';
    if (person.includes('Vitória') || person.includes('Helena')) return 'bg-yellow-100 border-yellow-300';
    return 'bg-purple-100 border-purple-300';
  };

  const getScheduleForDay = (day: string): ScheduleSlot[] => {
    const defaultSlots = defaultSchedule.filter(slot => slot.day === day);
    const customActivities = getActivitiesByDay(day);
    
    const defaultSlotsMapped: ScheduleSlot[] = defaultSlots.map((slot, idx) => {
      const slotId = `default-${day}-${idx}`;
      const override = getDefaultActivityOverride(slotId);
      const dateNotes = getNotesByActivityAndDayOfWeek(slotId, day);
      const firstNote = dateNotes.length > 0 ? dateNotes[0]?.notes : undefined;
      
      const activity = override ? override.activity : slot.activity;
      const time = override ? override.time : slot.time;
      const generalNotes = override ? override.notes : undefined;
      
      return {
        ...slot,
        activity,
        time,
        id: slotId,
        isDefault: true,
        generalNotes,
        dateNotes: firstNote,
      };
    });

    const customSlotsMapped: ScheduleSlot[] = customActivities.map(activity => {
      const dateNotes = getNotesByActivityAndDayOfWeek(activity.id, day);
      const firstNote = dateNotes.length > 0 ? dateNotes[0]?.notes : undefined;
      
      return {
        day: activity.day,
        time: activity.time,
        activity: activity.activity,
        person: activity.person,
        color: getColorForPerson(activity.person),
        type: 'class' as const,
        id: activity.id,
        isDefault: false,
        generalNotes: activity.notes,
        dateNotes: firstNote,
      };
    });

    return [...defaultSlotsMapped, ...customSlotsMapped];
  };

  const shouldShowSlot = (slot: ScheduleSlot): boolean => {
    if (slot.person === 'Adinei' && !filters.adinei) return false;
    if (slot.person === 'Carol' && !filters.carol) return false;
    if ((slot.person.includes('Vitoria') || slot.person.includes('Helena')) && !filters.meninas) return false;
    if (slot.person === 'Transporte' && !filters.logistica) return false;
    if (slot.type === 'free' && !filters.disponivel) return false;
    return true;
  };

  const toggleFilter = (person: string) => {
    setFilters(prev => ({
      ...prev,
      [person]: !prev[person as keyof typeof prev],
    }));
  };

  const handleAddActivity = () => {
    setAddModalOpen(true);
  };

  const handleActivityClick = (slot: ScheduleSlot) => {
    const allNotes: string[] = [];
    if (slot.generalNotes) allNotes.push(slot.generalNotes);
    const dateNotes = getNotesByActivityAndDayOfWeek(slot.id, slot.day);
    dateNotes.forEach(note => {
      if (note.notes) allNotes.push(note.date + ': ' + note.notes);
    });
    const displayNotes = slot.dateNotes || slot.generalNotes;
    
    setSelectedActivity({
      id: slot.id,
      day: slot.day,
      time: slot.time,
      activity: slot.activity,
      person: slot.person,
      isDefault: slot.isDefault,
      notes: displayNotes,
      allNotes: allNotes.length > 0 ? allNotes : undefined,
    });
    setNotesModalOpen(true);
  };

  // Abre modal de edição a partir do modal de notas
  const handleEditFromNotes = () => {
    setNotesModalOpen(false);
    setEditModalOpen(true);
  };

  // Arquiva atividade customizada
  const handleArchiveActivity = () => {
    if (selectedActivity) {
      // Implementar lógica de arquivo (por enquanto apenas remove)
      deleteActivity(selectedActivity.id);
      setNotesModalOpen(false);
    }
  };

  const handleFormSubmit = (formData: Omit<Activity, 'id'>) => {
    addActivity(formData);
    setAddModalOpen(false);
  };

  const handleEditSave = (activity: ActivityData) => {
    console.log('handleEditSave chamado com:', activity);
    
    if (activity.isDefault) {
      updateDefaultActivity(activity.id, {
        activity: activity.activity,
        time: activity.time,
        notes: activity.notes,
      });
      console.log('updateDefaultActivity chamado para:', activity.id);
    } else {
      updateActivity(activity.id, {
        activity: activity.activity,
        time: activity.time,
        notes: activity.notes,
        day: activity.day,
        person: activity.person,
        type: 'custom',
      });
      console.log('updateActivity chamado');
    }
    
    setEditModalOpen(false);
  };

  const handleDeleteActivity = (id: string) => {
    deleteActivity(id);
    setEditModalOpen(false);
    setNotesModalOpen(false);
  };

  const getQualityBadgeColor = (quality: string) => {
    switch (quality) {
      case "excellent":
        return "bg-green-500 text-white";
      case "good":
        return "bg-blue-500 text-white";
      case "limited":
        return "bg-orange-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getQualityLabel = (quality: string) => {
    switch (quality) {
      case "excellent":
        return "Excelente";
      case "good":
        return "Bom";
      case "limited":
        return "Limitado";
      default:
        return quality;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 py-8 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-start gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <Users className="w-8 h-8 text-blue-600" />
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Planilha de Horários da Família</h1>
            </div>
            <p className="text-slate-600 text-base md:text-lg">Conciliação de aulas e atividades - Adinei, Carol, Vitória e Helena</p>
          </div>
          <Button 
            onClick={handleAddActivity}
            className="bg-green-600 hover:bg-green-700 text-white gap-2 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Adicionar</span>
          </Button>
        </div>

        {/* Legend */}
        <Card className="mb-8 p-4 md:p-6 border-slate-200 shadow-sm">
          <h2 className="font-semibold text-slate-900 mb-4 text-lg flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Legenda de Cores
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-4">
            <label className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
              <input
                type="checkbox"
                checked={filters.adinei}
                onChange={() => toggleFilter('adinei')}
                className="w-4 h-4 rounded border-slate-300 cursor-pointer"
              />
              <div className="w-6 h-6 bg-blue-100 border-2 border-blue-300 rounded flex-shrink-0"></div>
              <span className="text-sm font-medium text-slate-700">Adinei</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
              <input
                type="checkbox"
                checked={filters.carol}
                onChange={() => toggleFilter('carol')}
                className="w-4 h-4 rounded border-slate-300 cursor-pointer"
              />
              <div className="w-6 h-6 bg-pink-100 border-2 border-pink-300 rounded flex-shrink-0"></div>
              <span className="text-sm font-medium text-slate-700">Carol</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
              <input
                type="checkbox"
                checked={filters.meninas}
                onChange={() => toggleFilter('meninas')}
                className="w-4 h-4 rounded border-slate-300 cursor-pointer"
              />
              <div className="w-6 h-6 bg-yellow-100 border-2 border-yellow-300 rounded flex-shrink-0"></div>
              <span className="text-sm font-medium text-slate-700">Meninas</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
              <input
                type="checkbox"
                checked={filters.logistica}
                onChange={() => toggleFilter('logistica')}
                className="w-4 h-4 rounded border-slate-300 cursor-pointer"
              />
              <div className="w-6 h-6 bg-red-100 border-2 border-red-300 rounded flex-shrink-0"></div>
              <span className="text-sm font-medium text-slate-700">Logística</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
              <input
                type="checkbox"
                checked={filters.disponivel}
                onChange={() => toggleFilter('disponivel')}
                className="w-4 h-4 rounded border-slate-300 cursor-pointer"
              />
              <div className="w-6 h-6 bg-green-100 border-2 border-green-300 rounded flex-shrink-0"></div>
              <span className="text-sm font-medium text-slate-700">Disponível</span>
            </label>
          </div>
        </Card>

        {/* Weekly Schedule Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4 mb-10">
          {days.map((day) => (
            <Card key={day} className="border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="bg-gradient-to-r from-slate-700 to-slate-800 text-white p-3 md:p-4">
                <h3 className="font-bold text-base md:text-lg">{day}</h3>
              </div>
              <div className="p-3 md:p-4 space-y-2 flex-1 overflow-y-auto">
                {getScheduleForDay(day).map((slot) => {
                  if (!shouldShowSlot(slot)) return null;
                  
                  return (
                    <div
                      key={slot.id}
                      className={`p-2.5 md:p-3 rounded-lg border-2 ${slot.color} transition-all hover:shadow-md group relative cursor-pointer hover:border-opacity-100`}
                      onClick={() => handleActivityClick(slot)}
                    >
                      <div className="text-xs font-bold text-slate-700 mb-1">{slot.time}</div>
                      <div className="text-xs md:text-sm font-semibold text-slate-900 mb-1 line-clamp-2">
                        {slot.activity}
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-medium text-slate-600">{slot.person}</span>
                        {slot.type === "alert" && (
                          <AlertCircle className="w-3 h-3 md:w-4 md:h-4 text-red-600" />
                        )}
                      </div>

                      {/* Indicador de notas */}
                      {(slot.generalNotes || slot.dateNotes) && (
                        <div className="mt-2 flex items-center gap-1 text-yellow-600">
                          <StickyNote className="w-3 h-3" />
                          <span className="text-xs font-medium">Tem notas</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>

        {/* Available Time Slots Section */}
        <Card className="p-4 md:p-6 border-slate-200 shadow-sm">
          <h2 className="font-semibold text-slate-900 mb-4 text-lg flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Janelas Disponíveis para Atividades Extracurriculares
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {availableSlots.map((slot, idx) => (
              <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <div className="flex justify-between items-start gap-2 mb-2">
                  <div>
                    <div className="font-semibold text-slate-900">{slot.day}</div>
                    <div className="text-sm text-slate-600">{slot.time}</div>
                  </div>
                  <Badge className={getQualityBadgeColor(slot.quality)}>
                    {getQualityLabel(slot.quality)}
                  </Badge>
                </div>
                <div className="text-sm text-slate-600">
                  <span className="font-medium">Duração:</span> {slot.duration}
                </div>
                <div className="text-sm text-slate-600">
                  <span className="font-medium">Disponível com:</span> {slot.available_with}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Modals */}
      <ActivityFormModal
        open={addModalOpen}
        onOpenChange={setAddModalOpen}
        onSubmit={handleFormSubmit}
        mode="add"
      />

      <ActivityNotesModal
        open={notesModalOpen}
        onOpenChange={setNotesModalOpen}
        activity={selectedActivity}
        onEdit={handleEditFromNotes}
        onArchive={handleArchiveActivity}
        onDelete={() => {}}
      />

      <UniversalActivityModal
        open={editModalOpen}
        onOpenChange={setEditModalOpen}
        activity={selectedActivity}
        onSave={handleEditSave}
        onDelete={handleDeleteActivity}
      />
    </div>
  );
}
