# Changelog

Every release, newest first. Deprecations are announced here and with `@deprecated` in the types; the entry says in
which version the API goes away.

## Unreleased

**A new look, same API.** The Adanotch that ships the new island design draws every node in it; your code doesn't
change, and on an older Adanotch the same view keeps the old look.

- "On" is brand cream with dark text: the `primary` button, a switched-on `toggle`, the active `tabs` tab
  (`container`) and the chosen `segmented` option.
- Buttons are pills; `outline` and `ghost` use indigo text.
- Cards are a dark ground with 22 pt corners and a hairline edge. `brand` is an indigo gradient, `tinted` a soft
  indigo ground, and `selected` draws a cream edge instead of filling the card.
- `alert` and `iconBadge` take the design system's status colours: their `accent` (and an alert's `default` and
  `secondary`) is indigo, and `warning` is yellow. The other nodes keep their tones.
- A `filled` badge has dark text on the tone.

**Needs a newer Adanotch.** An older Adanotch doesn't know the new poses and rejects the whole view that holds a
`ui.pet` with one, so use them only when your extension targets the Adanotch that ships them.

- Banners: `notify.banner({ title, subtitle, icon, tone, priority, duration, buttons })` drops a banner below the
  notch with your extension's name above it, like Adanotch's own. Up to two `buttons` call `onAction` (the banner
  goes); a banner without buttons opens your card when clicked. `priority: "news"` makes it wait in Recent
  notifications while the user is in a Focus; the default `normal` always shows. At most 6 a minute; every banner is
  also listed in Recent notifications. `notify.dismiss(id)` takes one away. Needs `notifications`.
- `island.open()` opens the island on your card, within 10 s of the user using one of your controls or banner buttons.
- `island.show` takes `priority: "attention"` for an activity that waits on the user: it goes before music beside the
  notch and stays visible when the user hides running activities there.
- The test kit records `ext.banners` (by id) and `ext.islandOpens`.
- On an older Adanotch `notify.banner` and `island.open` don't exist; check with `typeof notify.banner === "function"`
  and fall back to `notify.island`.

- Companion poses: 25 new ones are part of `PetPose`.
  - Power: `pluggedIn`, `charging`, `fullBattery`, `unplugged`.
  - AI agents: `thinking`, `reading`, `coding`, `approval`, `team`, `taskDone`, `stuck`.
  - Mac: `stuffed` (disk almost full), `carrying` (big download), `cleaning` (trash emptied), `eating` (file on the shelf).
  - Developer: `proud` (PR merged).
  - Everyday: `hello`, `goodbye`, `rushing`, `typing`, `stretching`, `drinking`.
  - Special days: `birthday`, `bayram`, `anniversary`.

## 0.2.0

The design system, as nodes. Everything here is optional and additive: a view written for 0.1.0 draws the same.

**Needs a newer Adanotch.** `alert`, `card` and `iconBadge` are new node types. An older Adanotch doesn't know them and
rejects the whole view that holds one, so use them only when your extension targets the Adanotch that ships 0.2.0.
Every other addition is an optional field that an older Adanotch ignores.

- `ui.alert(title, { message, tone, variant, button })`: a message under a header or above a form. `variant`:
  `ghost`, `tinted` or `border`.
- `ui.card(children, { variant, selected, action, value })`: a group of content on a card ground. `variant`:
  `bordered`, `borderless`, `tinted` or `brand`. With an `action` the whole card is a button.
- `ui.iconBadge(name, { tone, variant, size, round })`: a symbol on a tile.
- `ui.badge`: `dot`, `live` (a pulsing dot), `icon` and `filled`.
- `ui.button`: `variant` (`primary`, `secondary`, `outline`, `ghost`, `tinted`, `destructive`) and `size`. `primary`
  stays and means `variant: "primary"`.
- `ui.tabs(tabs, { style })`: `container` or `underline`.
- `ui.textField`: `icon`, `hint` and `invalid`.
- `ui.picker`: `style: "segmented"`.
- Testing: `texts()` reads an alert's `message` and a field's `hint`.

Not in the kit, on purpose: the Pro badge, module hues and raw colours (a `tone` is a meaning, and `swatch` is the one
colour you pick), and the window surface (extensions draw on the island).

## 0.1.0

First release.

- `@adanotch/kit`: the `AdanotchKit` global and the `Adanotch` namespace, as types.
- `@adanotch/kit/testing`: `loadExtension`, which runs your extension under Node on Adanotch's own runtime with the
  answers you mock. A missing `esbuild` is explained instead of failing with Node's module error.
- `@adanotch/kit/manifest.schema.json`: the JSON Schema of `manifest.json`. It accepts every permission the app does
  (`timer.read`, `timer.control`, `devices.read` and `files.drop` were missing).
- Companion poses: the ten newer ones (`recording`, `posing`, `celebrating`, `dizzy`, `melting`, `yawning`,
  `nightShift`, `alert`, `zen`, `searching`) are part of `PetPose`.
- Deprecated and ignored: the `triggers` and `priority` manifest fields. Subscribe to events in code with
  `AdanotchKit.events.on(...)`; the user decides the order in Settings.
