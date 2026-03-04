import { useState, useEffect } from 'react';

interface TimePickerScrollProps {
  value: string; // formato "HH:MM"
  onChange: (time: string) => void;
  label?: string;
}

export function TimePickerScroll({ value, onChange, label }: TimePickerScrollProps) {
  const [hours, setHours] = useState<string>('08');
  const [minutes, setMinutes] = useState<string>('00');

  // Atualizar estado interno quando o valor prop muda
  useEffect(() => {
    if (value && value.includes(':')) {
      const [h, m] = value.split(':');
      setHours(h.padStart(2, '0'));
      setMinutes(m.padStart(2, '0'));
    }
  }, [value]);

  // Notificar pai apenas quando horas ou minutos mudam (não na inicialização)
  const handleHoursChange = (newHours: string) => {
    setHours(newHours);
    onChange(`${newHours}:${minutes}`);
  };

  const handleMinutesChange = (newMinutes: string) => {
    setMinutes(newMinutes);
    onChange(`${hours}:${newMinutes}`);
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
    <div className="space-y-2">
      {label && <label className="text-sm font-medium text-slate-700">{label}</label>}
      
      <div className="flex gap-3 items-end bg-slate-50 p-4 rounded-lg border border-slate-200">
        {/* Hours Select */}
        <div className="flex-1">
          <label className="text-xs font-semibold text-slate-600 block mb-2">Hora</label>
          <select
            value={hours}
            onChange={(e) => handleHoursChange(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-base font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            {generateHours().map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>
        </div>

        {/* Separator */}
        <div className="text-2xl font-bold text-slate-400 mb-2">:</div>

        {/* Minutes Select */}
        <div className="flex-1">
          <label className="text-xs font-semibold text-slate-600 block mb-2">Min</label>
          <select
            value={minutes}
            onChange={(e) => handleMinutesChange(e.target.value)}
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

      {/* Display */}
      <div className="text-center text-sm font-semibold text-slate-700 bg-slate-100 p-2 rounded">
        {hours}:{minutes}
      </div>
    </div>
  );
}
