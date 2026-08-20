import { CourseProgress } from '../types';

const STORAGE_KEY = 'js-curso-progress-v2';

export const defaultProgress: CourseProgress = {
  completed: {},
  scores: {},
  soundOn: true,
  userName: 'Marcos',
};

export function loadProgress(): CourseProgress {
  if (typeof window === 'undefined') return defaultProgress;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        completed: parsed.completed || {},
        scores: parsed.scores || {},
        soundOn: parsed.soundOn !== false,
        userName: parsed.userName || 'Marcos',
      };
    }
  } catch (err) {
    console.warn('Failed to load course progress from localStorage:', err);
  }
  return defaultProgress;
}

export function saveProgress(progress: CourseProgress): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('Failed to save course progress:', err);
  }
}
