// The AdanotchKit object.
// Part of the Adanotch extension API; see index.d.ts.

declare namespace Adanotch {
  interface Kit {
    /** Registers the extension; call it once at the top level of your script. */
    activity<S = Record<string, never>>(extension: Extension<S>): Extension<S>;
    /** Same as `ctx.render`, for code that has no `ctx` at hand. */
    render(view: View): void;

    ui: {
      text(value: string | number, options?: { style?: TextStyle; tone?: Tone }): TextNode;
      markdown(value: string, options?: { tone?: Tone }): MarkdownNode;
      icon(name: Symbol, options?: { tone?: Tone }): IconNode;
      /** `size` is 16–120 points; default 40. */
      image(src: string, options?: { shape?: "rounded" | "circle"; size?: number }): ImageNode;
      pet(id: string, pose: PetPose, options?: { size?: number }): PetNode;
      swatch(color: string, options?: { size?: number }): SwatchNode;
      badge(
        text: string,
        options?: { tone?: Tone; dot?: boolean; live?: boolean; icon?: Symbol; filled?: boolean },
      ): BadgeNode;
      alert(
        title: string,
        options?: {
          message?: string;
          tone?: Tone;
          variant?: AlertVariant;
          button?: { label: string; action: string; value?: JSONValue };
        },
      ): AlertNode;
      /** `null`, `undefined` and `false` children are skipped. */
      card(
        children: (Node | null | undefined | false)[],
        options?: { variant?: CardVariant; selected?: boolean; action?: string; value?: JSONValue },
      ): CardNode;
      iconBadge(
        name: Symbol,
        options?: { tone?: Tone; variant?: IconBadgeVariant; size?: IconBadgeSize; round?: boolean },
      ): IconBadgeNode;
      gauge(label: string, value: number, options?: { tone?: Tone }): GaugeNode;
      ring(value: number, options?: { label?: string; tone?: Tone }): RingNode;
      progress(value: number, options?: { tone?: Tone }): ProgressNode;
      chart(
        values: Iterable<number>,
        options?: { style?: "line" | "area" | "bar"; min?: number; max?: number; tone?: Tone },
      ): ChartNode;
      timer(
        date: Date | number,
        options?: { style?: "timer" | "relative"; textStyle?: TextStyle; tone?: Tone },
      ): TimerNode;
      /** Vertical unless `axis: "h"`. `null`, `undefined` and `false` children are skipped: `cond && ui.text(…)`. */
      stack(
        children: (Node | null | undefined | false)[],
        options?: { axis?: "h" | "v"; spacing?: number; align?: "start" | "center" | "end" },
      ): StackNode;
      grid(children: (Node | null | undefined | false)[], options?: { columns?: number; spacing?: number }): GridNode;
      scroll(child: Node, options?: { maxHeight?: number }): ScrollNode;
      tabs(tabs: Tab[], options?: { style?: "container" | "underline" }): TabsNode;
      divider(): DividerNode;
      spacer(): SpacerNode;
      button(
        label: string,
        action: string,
        options?: {
          icon?: Symbol;
          primary?: boolean;
          variant?: ButtonVariant;
          size?: "small" | "regular";
          value?: JSONValue;
        },
      ): ButtonNode;
      toggle(label: string, action: string, isOn: boolean): ToggleNode;
      /** `min` 0 and `max` 100 unless given. */
      slider(
        action: string,
        value: number,
        options?: { min?: number; max?: number; step?: number; label?: string },
      ): SliderNode;
      textField(
        action: string,
        options?: {
          value?: string;
          placeholder?: string;
          changeAction?: string;
          icon?: Symbol;
          hint?: string;
          invalid?: boolean;
        },
      ): TextFieldNode;
      textArea(
        action: string,
        options?: { value?: string; placeholder?: string; changeAction?: string; lines?: number },
      ): TextAreaNode;
      datePicker(
        action: string,
        value: Date | number,
        options?: { mode?: "date" | "time" | "dateTime"; label?: string },
      ): DatePickerNode;
      table(headers: Iterable<string>, rows: Iterable<Iterable<string | number>>): TableNode;
      calendarDay(day: number): CalendarDayNode;
      countdown(start: Date | number, end: Date | number, options?: { label?: string; tone?: Tone }): CountdownNode;
      picker(
        action: string,
        value: string,
        options: (string | PickerOption)[],
        extra?: { label?: string; style?: "menu" | "segmented" },
      ): PickerNode;
      list(items: (ListItem | null | undefined | false)[]): ListNode;
    };

    storage: Storage;
    network: Network;

    /** More activities of yours beside the notch, e.g. one per running timer, or a short-lived toast. */
    island: {
      show(activity: IslandActivity): void;
      hide(id: string): void;
      /**
       * Opens the island on your card in Extensions, only within 10 s of the user using one of your controls or
       * banner buttons. Needs no permission.
       */
      open(): Promise<void>;
    };

    events: {
      /** Returns a function that unsubscribes. Throws a `PermissionError` without the event's permission. */
      // `Context<any>`: the events API cannot know the extension's own settings type, and a handler written against
      // `Context<MySettings>` is only assignable if this one is `any` (it would not be for `unknown`).
      on<E extends keyof Events>(
        event: E,
        // oxlint-disable-next-line typescript/no-explicit-any
        handler: (payload: Events[E], ctx: Context<any>) => void | Promise<void>,
      ): () => void;
      off<E extends keyof Events>(
        event: E,
        // oxlint-disable-next-line typescript/no-explicit-any
        handler: (payload: Events[E], ctx: Context<any>) => void | Promise<void>,
      ): void;
    };

    system: {
      /** Needs "system.stats". */
      stats(): Promise<SystemStats>;
      isOnline(): Promise<boolean>;
      appearance(): Promise<"light" | "dark">;
    };
    /** Needs "battery.read". */
    battery: { read(): Promise<BatteryState> };
    clipboard: {
      /** Needs "clipboard.read". `null` when the clipboard holds no text. */
      readText(): Promise<string | null>;
      /** Needs "clipboard.write". Up to 1 MB. */
      writeText(text: string): Promise<void>;
    };
    notify: {
      /** Needs "notifications": a short toast beside the notch. */
      island(notification: IslandNotification): void;
      /** Needs "notifications": a banner below the notch, with up to two buttons. */
      banner(banner: IslandBanner): void;
      /** Takes a banner of yours away before its time; without an id, the default `"banner"`. */
      dismiss(id?: string): void;
    };
    /** Uses what the Music module sees, so that module must be on. */
    media: {
      /** Needs "media.read". `null` when nothing plays. */
      nowPlaying(): Promise<NowPlaying | null>;
      /** The rest need "media.control". */
      play(): Promise<void>;
      pause(): Promise<void>;
      toggle(): Promise<void>;
      next(): Promise<void>;
      previous(): Promise<void>;
      seek(seconds: number): Promise<void>;
    };
    /** Uses the Timer module, so it must be on. */
    timer: {
      /** Needs "timer.read". */
      read(): Promise<TimerState>;
      /** The rest need "timer.control" and resolve with the new state. */
      start(): Promise<TimerState>;
      pause(): Promise<TimerState>;
      reset(): Promise<TimerState>;
      skip(): Promise<TimerState>;
      /** Picks an interval and resets the countdown to its full length. */
      select(mode: TimerMode): Promise<TimerState>;
    };
    calendar: {
      /** Needs "calendar.read", and calendar access for Adanotch itself. */
      events(options?: { days?: number }): Promise<CalendarEvent[]>;
      /** Needs "calendar.write", and calendar access for Adanotch itself. */
      createEvent(event: NewCalendarEvent): Promise<{ created: boolean }>;
    };
    /** Needs "shelf.add". */
    shelf: {
      addText(text: string, options?: { name?: string }): Promise<{ name: string }>;
      addLink(url: string, options?: { title?: string }): Promise<{ name: string }>;
      addDropped(path: string): Promise<{ added: boolean }>;
    };
    /** Needs "notes.append". */
    notes: {
      append(text: string): Promise<{ id: string; title: string }>;
      create(title: string, text?: string): Promise<{ id: string; title: string }>;
    };
    /** Keychain-backed OAuth helper and `adanotch://oauth/<id>` callback flow. */
    oauth: {
      callbackURL(): Promise<string>;
      /** Opens an `https://` authorization URL (within 10 s of a user action). */
      authorize(url: string, options?: { state?: string }): Promise<{ state: string }>;
      getToken(key?: string): Promise<string | null>;
      setToken(token: string, key?: string): Promise<void>;
      clearToken(key?: string): Promise<void>;
    };
    /** Registers dynamic items in Adanotch's ⌘K command palette. */
    palette: {
      set(items: PaletteEntry[]): void;
      clear(): void;
    };
    /** Needs "reminders.read", and reminders access for Adanotch itself. */
    reminders: { today(): Promise<Reminder[]> };
    /**
     * Values of `"type": "secret"` settings (API tokens), which the user types in Settings and Adanotch keeps in the
     * Keychain. `null` until the user sets one.
     */
    secrets: { get(key: string): Promise<string | null> };
    /**
     * Plays a short system sound: "Basso", "Blow", "Bottle", "Frog", "Funk", "Glass", "Hero", "Morse", "Ping", "Pop",
     * "Purr", "Sosumi", "Submarine" or "Tink". Silent when the user turned sound effects off in Settings › General;
     * at most one a second and 12 a minute. Needs no permission.
     */
    sound: {
      play(
        name:
          | "Basso"
          | "Blow"
          | "Bottle"
          | "Frog"
          | "Funk"
          | "Glass"
          | "Hero"
          | "Morse"
          | "Ping"
          | "Pop"
          | "Purr"
          | "Sosumi"
          | "Submarine"
          | "Tink",
      ): Promise<void>;
    };
    /** Opens an https:// or mailto: link, only within 10 s of the user using one of your controls. */
    open(url: string): Promise<void>;
  }
}
