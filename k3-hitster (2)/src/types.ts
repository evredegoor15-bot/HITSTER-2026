export type GameMode = 'menu' | 'classic' | 'timeline';
export type GameState = 'idle' | 'playing' | 'feedback' | 'gameover';

export interface Song {
  id: string;
  title: string;
  artist: string;
  year: number;
  appleAlbumId?: string;
  appleTrackId?: string;
  previewUrl?: string;
  artworkUrl?: string;
}

export interface ScoreState {
  current: number;
  high: number;
  streak: number;
  multiplier: number;
}

export interface TimelineEntry {
  song: Song;
  placed: boolean;
}
