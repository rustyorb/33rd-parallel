/** What was found on the globe when an investigation was opened. */
export type Finding =
  | {
      kind: 'line';
      title: string;
      pole: [number, number, number];
      widthKm: number;
      /** Places along it, in walking order, as they stood when saved. */
      places: Array<{ id: string; name: string; alongKm: number }>;
      control?: LineControl;
    }
  | {
      kind: 'pair';
      title: string;
      a: { id: string; name: string };
      b: { id: string; name: string };
      deg: number;
      /** The angle being searched for when it was found. */
      targetDeg: number;
    }
  | {
      kind: 'angle';
      title: string;
      deg: number;
      within: number;
      pairs: number;
      control?: AngleControl;
    };

interface ControlUsed {
  atlases: number;
  moveKm: number;
  seed: number;
  /** Average in shuffled atlases. */
  expected: number;
}
export interface LineControl extends ControlUsed {
  asGood: number;
  asMany: number;
}
export interface AngleControl extends ControlUsed {
  asMany: number;
  asFew: number;
}

export interface SourceDocument {
  id: string;
  title: string;
  url: string;
  note: string;
  /** A document kept with the investigation. */
  file?: { stored: string; name: string; size: number };
}

export interface HistoricalDate {
  id: string;
  when: string;
  what: string;
  /** Where the date came from. */
  from: string;
}

export interface Explanation {
  id: string;
  idea: string;
  supports: string;
  against: string;
}

export interface Investigation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  notes: string;
  finding: Finding;
  sources: SourceDocument[];
  dates: HistoricalDate[];
  explanations: Explanation[];
}
