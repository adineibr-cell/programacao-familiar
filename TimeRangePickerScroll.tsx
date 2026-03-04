import { useState, useEffect } from 'react';

interface TimeRangePickerScrollProps {
  value: string; // formato "HH:MM-HH:MM"
  onChange: (time: string) => void;
  label?: string;
}

export function TimeRangePickerScroll({ value, onChange, label }: TimeRangePickerScrollProps) {
  const [startHours, setStartHours] = useState<string>('08');
  const [startMinutes, setStartMinutes] = useState<string>('00');
  const [endHours, setEndHours] = useState<string>('11');
  const [endMinutes, setEndMinutes] = useState<string>('00');

  // Atualizar estado interno quando o valor prop muda
  useEffect(() => {
    if (value && value.includes('-')) {
      const [startTime, endTime] = value.split('-');
      if (startTime.includes(':')) {
        const [sh, sm] = startTime.split(':');
        setStartHours(sh.padStart(2, '0'));
        setStartMinutes(sm.padStart(2, '0'));
      }
      if (endTime.includes(':')) {
        const [eh, em] = endTime.split(':');
        setEndHours(eh.padStart(2, '0'));
        setEndMinutes(em.padStart(2, '0'));
      }
    }
  }, [value]);

  // Notificar pai quando horários mudam
  const updateTime = (sh: string, sm: string, eh: string, em: string) => {
    onChange(`${sh}:${sm}-${eh}:${em}`);
  };

  const handleStartHoursChange = (newHours: string) => {
    setStartHours(newHours);
    updateTime(newHours, startMinutes, endHours, endMinutes);
  };

  const handleStartMinutesChange = (newMinutes: string) => {
    setStartMinutes(newMinutes);
    updateTime(startHours, newMinutes, endHours, endMinutes);
  };

  const handleEndHoursChange = (newHours: string) => {
    setEndHours(newHours);
    updateTime(startHours, startMinutes, newHours, endMinutes);
  };

  const handleEndMinutesChange = (newMinutes: string) => {
    setEndMinutes(newMinutes);
    updateTime(startHours, startMinutes, endHours, newMinutes);
  };

  const generateHours = () => {
    const hours = [];
    for (let i = 0; i < 24; i++) {
      hours.push(i.toString().padStart(2, '0'));
    }
    return hours;
  };

  const generateMinutes = () => {
    const minutes = [];
    for (let i = 0; i < 60; i += 15) {
      minutes.push(i.toString().padStart(2, '0'));
    }
    return minutes;
  };

  return (
    <div className="space-y-3">
      {label && <label className="text-sm font-medium text-slate-700">{label}</label>}
      
      {/* Hora de Início */}
      <div>
        <label className="text-xs font-semibold text-slate-600 block mb-2">Hora de Início</label>
        <div className="flex gap-3 items-end bg-slate-50 p-3 rounded-lg border border-slate-200">
          <div className="flex-1">
            <select
              value={startHours}
              onChange={(e) => handleStartHoursChange(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-base font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {generateHours().map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </div>
          <div className="text-xl font-bold text-slate-400">:</div>
          <div className="flex-1">
            <select
              value={startMinutes}
              onChange={(e) => handleStartMinutesChange(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-base font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {generateMinutes().map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Hora de Fim */}
      <div>
        <label className="text-xs font-semibold text-slate-600 block mb-2">Hora de Fim</label>
        <div className="flex gap-3 items-end bg-slate-50 p-3 rounded-lg border border-slate-200">
          <div className="flex-1">
            <select
              value={endHours}
              onChange={(e) => handleEndHoursChange(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-base font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {generateHours().map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </div>
          <div className="text-xl font-bold text-slate-400">:</div>
          <div className="flex-1">
            <select
              value={endMinutes}
              onChange={(e) => handleEndMinutesChange(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-base font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {generateMinutes().map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Display */}
      <div className="text-center text-sm font-semibold text-slate-700 bg-blue-50 p-3 rounded border border-blue-200">
        {startHours}:{startMinutes} - {endHours}:{endMinutes}
      </div>
    </div>
  );
}
