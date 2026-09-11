---
name: migrate-bivwak-component
description: Use when the user wants to migrate, integrate, or port a component from bivwak-components into the rasa-chat-widget Stencil project — covers component creation, CSS token mapping, widget wiring, Storybook story, and validation.
---

# Migrate a Bivwak Component into the Widget

Follow this workflow to integrate any component from `bivwak-components/` as a Stencil web component in `packages/ui/`, wire it into the widget's message renderer, and expose it in Storybook.

---

## Step 1 — Understand the source component

1. Read `bivwak-components/embed/chat-widget-embed.js` and search for the `registerRenderer('<type>', …)` block for the target component type.
2. Read the relevant CSS section in `bivwak-components/chatbot-widget.css` (search for the `.cap-<component>` class).
3. Read the reference HTML in `bivwak-components/index.html` — find the `<div class="cap-<component>…">` block to get the exact rendered HTML that the component must produce.
4. Note the Rasa custom payload shape: `{ type: "<type>", … }` from the `renderCustom` call in `bivwak-components/embed/gallery.html`.

**Output of this step:** component tag name, props (payload fields), HTML structure, CSS class names and variables used.

---

## Step 2 — Create the Stencil component

1. Create `packages/ui/src/components/<component-name>/` with:
   - `rasa-<component-name>.tsx` — Stencil component
   - `rasa-<component-name>.scss` — scoped styles

### TSX rules
- Use `@Component({ tag: 'rasa-<name>', styleUrl: '...', shadow: true })`.
- For each payload field, declare a `@Prop()`.
- If the component needs `innerHTML` injection (rich HTML content), use a `private container: HTMLDivElement` ref with `componentDidLoad()` + `@Watch('propName')`. Do **not** declare `@Element()` unless you actually use the element reference elsewhere.
- For interactive state, use `@State()`.

### SCSS rules
- **Do not use `:global()` selectors** — they are not needed in Stencil shadow components and may be ignored. Use plain `.class element` selectors; they target shadow-root content correctly.
- **Map all CSS variables to widget tokens**, not `--cap-*` variables. The widget defines:
  - `--color-primary`, `--color-secondary`, `--color-secondary-10` through `-90`, `--color-danger`
  - `--font-family`, `--message-robot-background-color`, `--message-robot-color`
  - See `packages/ui/src/styles/colors.scss` and `theme.scss` for the full list.
- Provide hard-coded fallback values in every `var()` call so the component renders in Storybook without the global stylesheet.
- Use relative font sizes (`em`) rather than pixel values that depend on `--cap-font-size-base`.

---

## Step 3 — Add detection / message type constant (if auto-detecting from bot text)

If the component should render automatically when bot text matches a pattern:

1. Add a constant to `packages/ui/src/rasa-chatbot-widget/constants.ts`:
   ```ts
   export const MY_MESSAGE_TYPE = 'my-type' as const;
   ```
2. If a text heuristic is needed, add a `looksLike<Type>(text: string): boolean` function to `packages/ui/src/utils/` with a focused regex.
3. Write a test file `packages/ui/src/utils/<detector>.test.ts` covering truthy, falsy, and edge-case inputs.
4. Run `cd packages/ui && npx jest --testPathPattern="<detector>" --no-coverage` to confirm all tests pass.

---

## Step 4 — Wire into `renderMessage`

Edit `packages/ui/src/rasa-chatbot-widget/rasa-chatbot-widget.tsx`:

1. Add imports at the top.
2. In `renderMessage`, either:
   - Add a new `case MY_MESSAGE_TYPE:` that returns `<chat-message sender={…}><rasa-my-component …/></chat-message>`.
   - Or, inside an existing `case MESSAGE_TYPES.TEXT:`, branch on `looksLike<Type>(message.text)` before the default render.
3. If handling raw Rasa `custom` payloads not known to the SDK, intercept in `onNewMessage` before the queue by detecting `(data as any).type === 'my-type'` and casting to a local interface.

---

## Step 5 — Add the Storybook story

Create `storybook/stories/components/<component-name>.stories.ts`:

- Follow the pattern in existing stories (e.g. `accordion.stories.ts`, `carousel.stories.ts`).
- Title: `"Message Output Components/<Component Label>"`.
- For **single-line props**: pass via HTML attribute — `<rasa-my-component prop="value"></rasa-my-component>`.
- For **multiline strings or object props**: always use the `<script>` injection pattern — never pass via HTML attribute (newlines are normalised to spaces by the HTML parser):
  ```ts
  render: () => `
    <rasa-my-component id="x"></rasa-my-component>
    <script>
      (function() {
        var el = document.getElementById('x');
        el.myProp = ${JSON.stringify(value)};
      })();
    </script>`
  ```
- The `FullContent` story must use the **exact reference HTML from `bivwak-components/index.html`** (not Markdown-converted output) so the visual result can be compared directly against the source of truth.

---

## Step 6 — Build and validate

```bash
cd packages/ui && npm run build
cd packages/ui && npx jest --no-coverage
cd storybook && npm run build-storybook
```

All three must succeed with zero errors before the work is done. The `npm run build` step regenerates `components.d.ts` and the auto-generated `readme.md` inside the component folder — both are expected artifacts.

After the Storybook dev server is restarted, clear Vite's cache if components don't appear:
```bash
rm -rf storybook/node_modules/.vite
```

---

## Checklist before closing

- [ ] `@Element()` is declared only if actually used
- [ ] SCSS uses `--color-*` / `--font-family` widget tokens, not `--cap-*` bivwak tokens
- [ ] No `:global()` in SCSS
- [ ] Multiline story props use JS setter, not HTML attribute
- [ ] `FullContent` story matches the reference HTML from `bivwak-components/index.html`
- [ ] All tests pass (`149+` baseline)
- [ ] Plan/scratch files deleted from repo root
