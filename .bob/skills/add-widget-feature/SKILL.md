---
name: add-widget-feature
description: Use when the user wants to add, modify, or expose a new feature/option on the rasa-chat-widget itself — covers adding a @Prop, wiring it through the config store, updating the Messenger functional component, writing a @Watch, styling in SCSS, updating docs.json, and validating with build + tests.
---

# Add a Feature to the Rasa Chat Widget

Follow this workflow whenever a new option (prop, behaviour, visual toggle) must be added to the
`rasa-chatbot-widget` Stencil component itself — not to a message-rendering component.

---

## Step 1 — Understand the reference implementation

If the feature exists in `bivwak-components/`:

1. Search `bivwak-components/embed/chat-widget-embed.js` for the config key (e.g. `enableFullscreen`).
2. Read the surrounding JS to understand: default value, where the HTML element is rendered, and
   what CSS class / inline-style change is applied at runtime.
3. Search `bivwak-components/chatbot-widget.css` for the matching `.cap-widget--<state>` class or
   `[data-cap-*]` attribute selector to get the exact layout/colour rules.
4. Note the config key name — use it as the `@Prop` name for consistency.

**Output:** prop name, default value, where it affects HTML, what CSS changes it drives.

---

## Step 2 — Add the prop to constants and the config store

### `packages/ui/src/rasa-chatbot-widget/constants.ts`

Add the default value and any companion type constants to `WIDGET_DEFAULT_CONFIGURATION`:

```ts
MY_FEATURE: false,   // or appropriate default
```

For union-typed props (e.g. `'light' | 'dark'`), also export named constants and a type alias:

```ts
export const MY_FEATURE_A = 'a' as const;
export const MY_FEATURE_B = 'b' as const;
export type MyFeatureType = typeof MY_FEATURE_A | typeof MY_FEATURE_B;
```

Only import in other files the constants that are **actually used** there — unused imports are
TypeScript errors in this project (strict `noUnusedLocals`).

### `packages/ui/src/store/config-store.ts`

1. Add the field to the `WidgetConfig` type.
2. Add the initialiser in `configStoreDefaults` using the constant:
   ```ts
   myFeature: WIDGET_DEFAULT_CONFIGURATION.MY_FEATURE,
   ```

### `packages/ui/src/store/config-store.test.ts`

Update the `'returns the default configuration'` test expectation to include the new field.

---

## Step 3 — Declare the @Prop and wire componentWillLoad

In `packages/ui/src/rasa-chatbot-widget/rasa-chatbot-widget.tsx`:

1. Add a JSDoc + `@Prop()`:
   ```ts
   /**
    * Description of what this prop does.
    */
   @Prop() myFeature: boolean = false;
   ```

2. Destructure it in `componentWillLoad` and pass it to `setConfigStore(…)`.

3. Add a `@Watch` **immediately after** the existing `@Watch('authenticationToken')` block so
   runtime prop changes (e.g. from Storybook) propagate to the store:
   ```ts
   @Watch('myFeature')
   onMyFeatureChange(newValue: boolean) {
     setConfigStore({ myFeature: newValue });
   }
   ```

> **Why the @Watch is mandatory:** `componentWillLoad` runs only once. Without a watcher, changing
> the prop after mount (Storybook controls, dynamic host-page updates) has no effect.

---

## Step 4 — Panel / UI state that needs toggling

If the feature introduces a UI element with an open/closed state (e.g. a panel, a modal, a
dropdown), **never manage that state with direct DOM manipulation** (`removeAttribute('hidden')`,
`classList.toggle`, etc.). Stencil reconciles the VDOM on every re-render and will silently reset
any attribute you set by hand.

### Correct pattern: host-owned @State + callback prop

```ts
// In rasa-chatbot-widget.tsx
@State() isMyPanelOpen: boolean = false;

private toggleMyPanel = (): void => {
  this.isMyPanelOpen = !this.isMyPanelOpen;
};

// In render():
<Messenger
  isMyPanelOpen={this.isMyPanelOpen}
  onToggleMyPanel={this.toggleMyPanel}
  …
>
```

```tsx
// In messenger.tsx
type MessengerProps = {
  isMyPanelOpen?: boolean;
  onToggleMyPanel?: () => void;
  …
};

// Panel visibility driven by prop, not DOM:
<div hidden={!isMyPanelOpen} …>…</div>

// Button calls the callback, no DOM queries:
<button onClick={onToggleMyPanel}>…</button>
```

**Also remember:** reset any dependent panel state when the widget is opened/closed (e.g. inside
`toggleOpenState`) to avoid stale-open panels.

---

## Step 5 — Pass the value reactively to child components

### Anti-pattern to avoid
Do **not** read `configStore().myFeature` inside a functional component like `Messenger`. Functional
components in Stencil re-render only when the **host** `@State`/`@Prop` changes — a store update
alone will not trigger a re-render.

### Correct pattern
Pass the prop value directly from the host `render()` to any functional component that needs it:

```tsx
// In rasa-chatbot-widget.tsx render():
<Messenger
  myFeature={this.myFeature}
  …
>
```

```tsx
// In messenger.tsx:
type MessengerProps = {
  …
  myFeature: boolean;
};

export const Messenger: FunctionalComponent<MessengerProps> = (
  { …, myFeature }, children
) => {
  return (
    …
    {myFeature && <SomeElement />}
    …
  );
};
```

---

## Step 6 — Add or update SCSS

### Widget-shell styles (`rasa-chatbot-widget.scss`)

All style changes for the widget shell live in
`packages/ui/src/rasa-chatbot-widget/rasa-chatbot-widget.scss`.

Rules:
- Use **widget tokens** (`--header-color`, `--color-primary`, `--color-secondary`, etc.) from
  `packages/ui/src/styles/theme.scss` and `colors.scss` — never raw `--cap-*` variables.
- For buttons rendered in the header (dark `--header-background-color`), use
  `color: var(--header-color)` and `border: 1px solid rgba(255,255,255,0.35)` so they are visible
  on both light and dark primary colours.
- Interactive controls (buttons, clickable icons) must have a `<button type="button">` wrapper with
  explicit dimensions, `display: inline-flex`, `cursor: pointer` — never a bare icon with only
  `cursor: pointer`.
- If multiple action buttons appear in the header, wrap them in a
  `<div class="messenger__header__actions">` flex container (gap: 6px) so they stay aligned.

### Appearance variants driven by host attributes (`:host([data-cap-*])`)

When a prop sets a `data-*` attribute on the host element (e.g. via `this.el.setAttribute(…)`), the
CSS to react to that attribute **must** use `:host([data-cap-*])` selectors inside
`rasa-chatbot-widget.scss`. Standard attribute selectors like `[data-cap-theme="dark"]` are scoped
to the light DOM and cannot see inside a shadow root.

```scss
// ✅ Correct — runs inside the shadow root, reads host attributes
:host([data-cap-theme='dark']) {
  --color-secondary: #1e2733;
  --messenger-background-color: #1e2733;
  // … override any --color-* / semantic tokens used by shadow children
}

// ❌ Wrong — this selector never matches anything inside the shadow root
[data-cap-theme='dark'] {
  --color-secondary: #1e2733;
}
```

**Pattern for appearance token overrides:**

1. Define new CSS custom properties (e.g. `--bubble-border-radius-bot`) in the `:host([data-cap-*])`
   blocks inside `rasa-chatbot-widget.scss`.
2. In every component SCSS that should respond to the setting, consume the new variable with a
   fallback to the previous hardcoded value:
   ```scss
   border-radius: var(--bubble-border-radius-bot, 4px 14px 14px 14px);
   ```
3. This keeps component SCSS backward-compatible: if no `data-cap-radius` attribute is set the
   fallback applies, and the override kicks in only when the host attribute is present.

### Component-level styles

If the feature requires changes to an individual component's SCSS (e.g.
`rasa-text-message-v2.scss`), follow the same token convention — override existing variables or add
new ones consumed with `var(--my-token, fallback)`.

---

## Step 7 — Update docs.json

`packages/ui/doc/docs.json` is the Storybook prop metadata source. The build regenerates it, but
only when the build succeeds. If there is a pre-existing build error, fix it first.

After a successful build, verify the new prop appears correctly:

```bash
grep -n "myFeature\|my-feature" packages/ui/doc/docs.json
```

Expected shape:
```json
{
  "name": "myFeature",
  "type": "boolean",
  "attr": "my-feature",
  "default": "false",
  "docs": "..."
}
```

---

## Step 8 — Update the Storybook story

In `storybook/stories/rasa-chat-widget.stories.ts`, add the new prop to the relevant `argTypes`
category (`tableFeatures`, `tableBackend`, or `tableHighLevel`):

```ts
myFeature: { table: tableFeatures },
```

---

## Step 9 — Build and validate

Run in order — each step must pass before the next:

```bash
cd packages/ui && npm run build
cd packages/ui && npx jest --no-coverage
```

Both must succeed with **zero errors** and **no new test failures** before the work is done.

After restarting the Storybook dev server, clear Vite's cache if the new control doesn't appear:

```bash
rm -rf storybook/node_modules/.vite
```

---

## Checklist before closing

- [ ] `WIDGET_DEFAULT_CONFIGURATION` updated in `constants.ts`
- [ ] Union-type constants and type alias exported from `constants.ts` (if applicable)
- [ ] Only actually-used constants imported per file (avoid `noUnusedLocals` errors)
- [ ] `WidgetConfig` type + `configStoreDefaults` updated in `config-store.ts`
- [ ] `config-store.test.ts` expectation updated
- [ ] `@Prop()` declared with JSDoc in `rasa-chatbot-widget.tsx`
- [ ] `componentWillLoad` destructures and passes the prop to `setConfigStore`
- [ ] `@Watch` added for the new prop
- [ ] UI panel state managed as `@State` on the host + callback prop — **no direct DOM manipulation**
- [ ] Panel state reset in `toggleOpenState` if applicable
- [ ] Prop passed explicitly to `Messenger` (or other functional component) — NOT read from store inside the functional component
- [ ] Host attribute effects styled with `:host([data-cap-*])` in `rasa-chatbot-widget.scss` — NOT bare attribute selectors
- [ ] New CSS tokens consumed in component SCSS via `var(--my-token, fallback)` for backward compatibility
- [ ] SCSS uses widget tokens (`--color-*`, `--header-color`, etc.), not raw `--cap-*`; interactive controls use `<button>` wrapper
- [ ] `docs.json` reflects the new prop name (verified post-build)
- [ ] Storybook `argTypes` updated
- [ ] `npm run build` passes
- [ ] `npx jest --no-coverage` passes (149+ baseline)
