/**
 * Funciones para manejo de LocalStorage
 * Guarda y carga el progreso del usuario
 */

import { AppState } from './types';

const STORAGE_KEY = 'reported-speech-trainer';

/**
 * Guarda el estado de la aplicación en localStorage
 */
export function saveToStorage(state: Partial<AppState>): void {
  try {
    const dataToSave = {
      score: state.score,
      streak: state.streak,
      progress: state.progress,
      badges: state.badges,
      preferences: state.preferences
    };
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  } catch (error) {
    console.warn('Error saving to localStorage:', error);
  }
}

/**
 * Carga el estado de la aplicación desde localStorage
 */
export function loadFromStorage(): Partial<AppState> | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return null;
    
    const parsed = JSON.parse(saved);
    
    // Convertir fechas de badges si existen
    if (parsed.badges) {
      parsed.badges = parsed.badges.map((badge: any) => ({
        ...badge,
        earnedAt: badge.earnedAt ? new Date(badge.earnedAt) : undefined
      }));
    }
    
    return parsed;
  } catch (error) {
    console.warn('Error loading from localStorage:', error);
    return null;
  }
}

/**
 * Limpia todos los datos guardados
 */
export function clearStorage(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn('Error clearing localStorage:', error);
  }
}

/**
 * Verifica si localStorage está disponible
 */
export function isStorageAvailable(): boolean {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}