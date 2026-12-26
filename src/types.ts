export interface Platform {
  name: string;
  url: string;
}

export interface Comment {
  source: string;
  url: string;
  comment: string;
}

export interface Game {
  name: string;
  /** ISO date, as precise as known: YYYY, YYYY-MM or YYYY-MM-DD */
  date?: string;
  banner?: string;
  url?: string;
  oldUrl?: string;
  targetUrl?: string;
  description?: string;
  credit?: string;
  comment?: string;
  contest?: string;
  unfinished?: boolean;
  platforms?: Platform[];
  sources?: Platform[];
  comments?: Comment[];
}
