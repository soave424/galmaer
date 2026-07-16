/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Friend {
  name: string;
  role: string;
  score: number;
  emoji: string;
}

export interface Mission {
  id: string;
  text: string;
  points: number;
  isCompleted: boolean;
  image: string | null;
}

export interface Quiz {
  question: string;
  choices: string[];
  answer: number;
}

export interface HallOfFameEntry {
  name: string;
  date: string;
  score?: number;
  title?: string;
}

// Baseball Specific Models
export interface PredictionMatchup {
  id: string;
  home: string;
  away: string;
  homeColor: string;
  awayColor: string;
  selectedWinner?: "home" | "away" | null;
  actualWinner?: "home" | "away" | null;
}

export interface CheeringTeam {
  name: string;
  rank: number;
  votes: number;
  color: string;
}

// Dog Specific Models
export interface DogHotspot {
  id: string;
  part: string;
  title: string;
  description: string;
  x: number; // percentage coordinate for visual map
  y: number; // percentage coordinate for visual map
}

// Cat Specific Models
export interface CatBreedSlide {
  id: string;
  name: string;
  emoji: string;
  imageAlt: string;
  description: string;
  temperament: string;
}

export interface CatCafe {
  id: string;
  name: string;
  lat: number;
  lng: number;
  city: "seoul" | "busan";
  address: string;
  rating: number;
  description: string;
}

export interface HobbyState {
  baseballPoints: number;
  dogPoints: number;
  catPoints: number;
  
  // Baseball specific states
  baseballMissions: Mission[];
  baseballQuiz: Quiz[];
  baseballHallOfFame: HallOfFameEntry[];
  predictions: PredictionMatchup[];
  cheeringTeams: CheeringTeam[];
  totalPredictionsMade: number;
  correctPredictions: number;

  // Dog specific states
  dogMissions: Mission[];
  dogQuiz: Quiz[];
  dogHallOfFame: HallOfFameEntry[];
  dogLearnedBreeds: string[];
  
  // Cat specific states
  catMissions: Mission[];
  catQuiz: Quiz[];
  catHallOfFame: HallOfFameEntry[];
  catLearnedBreeds: string[];
  catDictionarySearched: boolean;
}
