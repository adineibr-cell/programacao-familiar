import { useState, useEffect } from 'react';

export interface DefaultActivityOverride {
  id: string; // default-{day}-{idx}
  activity: string;
  time: string;
  notes?: string;
}

const STORAGE_KEY = 'family_schedule_default_overrides';

export function useDefaultActivityOverrides() {
  const [overrides, setOverrides] = useState<DefaultActivityOverride[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Carregar overrides do localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setOverrides(JSON.parse(saved));
      } catch (error) {
        console.error('Erro ao carregar overrides:', error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Salvar overrides no localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    }
  }, [overrides, isLoaded]);

  const updateDefaultActivity = (id: string, updates: Partial<DefaultActivityOverride>) => {
    console.log('updateDefaultActivity chamado com id:', id, 'updates:', updates);
    const existingOverride = overrides.find(o => o.id === id);
    
    if (existingOverride) {
      // Atualizar override existente
      const newOverrides = overrides.map(o =>
        o.id === id ? { ...o, ...updates } : o
      );
      setOverrides(newOverrides);
    } else {
      // Criar novo override
      const newOverride: DefaultActivityOverride = {
        id,
        activity: updates.activity || '',
        time: updates.time || '',
        notes: updates.notes,
      };
      setOverrides([...overrides, newOverride]);
    }
  };

  const getDefaultActivityOverride = (id: string): DefaultActivityOverride | undefined => {
    return overrides.find(o => o.id === id);
  };

  const deleteDefaultActivityOverride = (id: string) => {
    setOverrides(overrides.filter(o => o.id !== id));
  };

  const clearAllOverrides = () => {
    setOverrides([]);
  };

  return {
    overrides,
    updateDefaultActivity,
    getDefaultActivityOverride,
    deleteDefaultActivityOverride,
    clearAllOverrides,
    isLoaded,
  };
}
