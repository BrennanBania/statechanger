// Type definitions for the Music App
export interface Track {
  id?: number;
  title: string;
  duration?: string;
  [key: string]: any;
}

export interface Album {
  id: number;
  title: string;
  artist: string;
  description: string;
  year: number;
  image: string;
  tracks: Track[];
}
