// Data Adanotch gives an extension, and what an extension can show beside the notch.
// Part of the Adanotch extension API; see index.d.ts.

declare namespace Adanotch {
  // MARK: Data from Adanotch

  interface SystemStats {
    cpuPercent: number;
    ramPercent: number;
    usedMemoryGB: number;
    totalMemoryGB: number;
  }
  interface BatteryState {
    percentage: number;
    isCharging: boolean;
    isPluggedIn: boolean;
    hasInternalBattery: boolean;
    /** Until full while charging, until empty otherwise; `null` while macOS is still estimating. */
    minutesRemaining: number | null;
    /** Connected Bluetooth devices that report a battery. */
    devices: { name: string; percentage: number }[];
  }
  interface NowPlaying {
    title: string;
    artist: string;
    album: string;
    /** Seconds. */
    duration: number;
    /** Seconds played. */
    elapsed: number;
    isPlaying: boolean;
    /** Bundle id of the player, e.g. "com.spotify.client". */
    app: string;
  }
  interface CalendarEvent {
    id: string;
    title: string;
    calendar: string;
    /** Milliseconds; `new Date(start)`. */
    start: number;
    end: number;
    /** Zoom, Meet, Teams… link found in the event. */
    meetingURL: string | null;
    attendees: number;
  }
  type TimerMode = "focus25" | "focus50" | "shortBreak5" | "longBreak15";
  /** The Odak (Pomodoro) timer. */
  interface TimerState {
    mode: TimerMode;
    isBreak: boolean;
    isRunning: boolean;
    /** Seconds left in this interval (the full length while idle). */
    remainingSeconds: number;
    /** Milliseconds since 1970 when the running interval ends; `null` while paused or idle. */
    endsAt: number | null;
    /** 1-based number of the running focus interval, as the island shows "2 / 4". */
    cycle: number;
    completedCycles: number;
  }
  interface NewCalendarEvent {
    title: string;
    start: Date | number;
    end?: Date | number;
    durationMinutes?: number;
    allDay?: boolean;
  }
  interface DroppedFile {
    name: string;
    path: string;
    ext: string;
    size: number;
  }
  interface OAuthCallbackPayload {
    code: string | null;
    state: string | null;
    error: string | null;
    params: Record<string, string>;
  }
  interface PaletteEntry {
    id: string;
    title: string;
    subtitle?: string;
    icon?: Symbol;
    keywords?: string[];
    action: string;
    value?: JSONValue;
    closesIsland?: boolean;
  }
  interface Reminder {
    id: string;
    title: string;
    list: string;
    /** Milliseconds, or `null` without a due date. */
    due: number | null;
    isCompleted: boolean;
    isOverdue: boolean;
  }
  interface IslandNotification {
    text: string;
    icon?: Symbol;
    tone?: Tone;
    /** Seconds, 1–15; default 3. */ duration?: number;
  }
  interface IslandActivity {
    /** Yours to choose; `show` again with the same id updates it. At most 8 at a time. */
    id: string;
    compact?: Compact;
    expanded?: Node;
    /** Seconds (1–60) before it goes away on its own; without it, it stays until `hide(id)`. */
    duration?: number;
    /**
     * `attention` puts a lasting activity before music and other running activities beside the notch, and keeps it
     * visible when the user hides running activities there. For something that waits on the user; default `normal`.
     */
    priority?: "normal" | "attention";
  }
  /**
   * How much a banner matters. `news` (something nice to know) waits in Recent notifications while the user is in a
   * Focus; `normal` (default) always shows.
   */
  type BannerPriority = "news" | "normal";
  interface BannerButton {
    label: string;
    /** Calls `onAction(action, ctx, value)`, which may call `open()` or `island.open()`. The banner goes. */
    action: string;
    value?: JSONValue;
    /** The one filled button, in the banner's tone. */
    primary?: boolean;
  }
  /**
   * A banner below the notch with your extension's name above it. Without buttons a click on it opens your card in
   * the island; with them, it only answers its buttons. Every banner is also listed in Recent notifications.
   */
  interface IslandBanner {
    /** Yours to choose; a banner with the same id replaces the one showing. Default `"banner"`. */
    id?: string;
    /** Up to 80 characters. */
    title: string;
    /** One line under the title, up to 120 characters. */
    subtitle?: string;
    /** Default `bell.fill`. */
    icon?: Symbol;
    /** Colours the icon and the primary button. Default `accent`. */
    tone?: Tone;
    /** Default `normal`. */
    priority?: BannerPriority;
    /**
     * Seconds, 2–30; default 6. The user's banner length setting scales it, and it waits while the pointer is on it.
     * At most 6 banners a minute.
     */
    duration?: number;
    /** At most two. */
    buttons?: BannerButton[];
  }
}
