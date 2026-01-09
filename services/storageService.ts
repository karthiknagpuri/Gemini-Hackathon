import type { GameData } from '../types';

const SAVE_KEY = 'profiler-adventure-game-data';

export const saveGameData = (data: GameData): void => {
  try {
    const dataString = JSON.stringify(data);
    localStorage.setItem(SAVE_KEY, dataString);
  } catch (error) {
    console.error("게임 데이터 저장 실패:", error);
  }
};

export const loadGameData = (): GameData | null => {
  try {
    const dataString = localStorage.getItem(SAVE_KEY);
    if (dataString === null) {
      return null;
    }
    return JSON.parse(dataString) as GameData;
  } catch (error) {
    console.error("게임 데이터 불러오기 실패:", error);
    localStorage.removeItem(SAVE_KEY);
    return null;
  }
};
