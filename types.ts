export interface Choice {
  id: string;
  text: string;
}

export interface Scene {
  description: string;
  choices: Choice[];
  imageUrl?: string | null;
  isImageLoading?: boolean;
}

export interface Character {
  name: string;
  description: string;
  relationship: string;
  disposition: string;
}

export interface Clue {
  id: string;
  name: string;
  description: string;
  foundLocation: string;
}

export interface GameState {
  caseFile: {
    title: string;
    summary: string;
  };
  currentScene: Scene;
  characters: Character[];
  clues: Clue[];
  storyHistory: string[];
  turnCount: number;
  isGameOver: boolean;
  isGameWon: boolean;
  gameResult: string;
}

export interface GameData {
  currentGame: GameState | null;
  unsolvedCases: GameState[];
  solvedCases: GameState[];
}
