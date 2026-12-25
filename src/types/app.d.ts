/* Shapes of the saved data, for VS Code autocomplete and hover only. The build ignores this folder.
   Everything is stored on the phone in localStorage. Keys: LS_KEY ("lightofadvent-data") holds AppState;
   LS_KEY + "-lang", "-fam", "-bible", "-fs", "-sec", "-rows" hold the prayer sheet's settings and today's progress;
   THEME_KEY and PIN_KEY hold the theme and the PIN record (see core/0100-setup.js). */

/** One day prayed, by its date "YYYY-MM-DD" on the phone's clock. */
interface DayPrayed {
  /** when it was prayed or marked (ISO time); noon of that day for a past day marked later */
  at: string;
  /** "app" = finished with the Amen button, "mark" = marked prayed from a printed booklet */
  src: 'app' | 'mark';
  lang: 'en' | 'la';
  /** prayed together in Family mode, or marked "as a family" */
  fam: boolean;
}

interface Reflection {
  text: string;
  /** when it was first saved (ISO time); missing on reflections from before v11 */
  createdAt?: string;
  /** when it was last saved (ISO time) */
  updatedAt: string;
}

/** An entry in the intentions journal. */
interface JournalEntry {
  id: string;
  text: string;
  /** when it was added (milliseconds) */
  createdAt: number;
  /** when it was last brought to the wreath (ISO time) */
  usedAt?: string;
}

interface AppState {
  v: 1;
  /** days prayed, by "YYYY-MM-DD" */
  days: Record<string, DayPrayed>;
  /** candles lit: "2026-w1".."2026-w4" for each week's candle, "2026-c" for the Christ candle; ISO time it was lit */
  lit: Record<string, string>;
  /** times the St. Andrew prayer was said, by "YYYY-MM-DD" (0..15) */
  andrew: Record<string, number>;
  /** when the St. Andrew prayer reached 15 on that day (ISO time) */
  andrewAt?: Record<string, string>;
  /** reflections, by "YYYY-MM-DD" */
  reflections: Record<string, Reflection>;
  /** today's intention, shown at the top of the prayers */
  intention: string;
  journal: JournalEntry[];
  /** achievements earned: id → ISO time earned */
  badges: Record<string, string>;
  updatedAt: number;
  /** set once v2's catch-up has lit the candles for days prayed before v2 */
  litV2?: 1;
}
