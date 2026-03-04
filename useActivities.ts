import { useState, useEffect } from 'react';

export interface Activity {
  id: string;
  person: string;
  time: string;
  activity: string;
  day: string;
  type: 'custom' | 'default';
  notes?: string;
}

export interface DefaultSchedule {
  id: string;
  day: string;
  time: string;
  activity: string;
  person: string;
  type: 'class' | 'free' | 'alert';
}

const STORAGE_KEY = 'family_schedule_activities';

export function useActivities(defaultSchedule?: DefaultSchedule[]) {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Carregar atividades do localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setActivities(JSON.parse(saved));
      } catch (error) {
        console.error('Erro ao carregar atividades:', error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Salvar atividades no localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
    }
  }, [activities, isLoaded]);

  const addActivity = (activity: Omit<Activity, 'id'>) => {
    const newActivity: Activity = {
      ...activity,
      id: Date.now().toString(),
    };
    setActivities([...activities, newActivity]);
    return newActivity;
  };

  const updateActivity = (id: string, updates: Partial<Activity>) => {
    console.log('updateActivity chamado com id:', id, 'updates:', updates);
    const newActivities = activities.map((activity) =>
      activity.id === id ? { ...activity, ...updates } : activity
    );
    console.log('newActivities:', newActivities);
    setActivities(newActivities);
  };

  const deleteActivity = (id: string) => {
    setActivities(activities.filter((activity) => activity.id !== id));
  };

  const getActivitiesByDay = (day: string) => {
    return activities.filter((activity) => activity.day === day);
  };

  const getAllActivities = () => {
    return activities;
  };

  const clearAllActivities = () => {
    setActivities([]);
  };

  return {
    activities,
    addActivity,
    updateActivity,
    deleteActivity,
    getActivitiesByDay,
    getAllActivities,
    clearAllActivities,
    isLoaded,
  };
}
