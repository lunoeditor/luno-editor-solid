<p align="center">
  <img src="assets/logo.svg" width="112" alt="Luno Editor logo">
</p>

<h1 align="center">Luno Editor for Solid</h1>

<p align="center">
  <strong>A complete rich text editor in one Solid component.</strong><br>
  Controlled values, reactive props and fine-grained editor state, built for Solid 2.
</p>

<p align="center">
  <a href="https://github.com/lunoeditor/luno-editor-solid/actions/workflows/ci.yml"><img src="https://github.com/lunoeditor/luno-editor-solid/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/luno-editor-solid"><img src="https://img.shields.io/npm/v/luno-editor-solid.svg" alt="npm version"></a>
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT license">
  <img src="https://img.shields.io/badge/Solid-2.x-2c4f7c.svg" alt="Solid 2">
  <img src="https://img.shields.io/badge/TypeScript-ready-3178c6.svg" alt="TypeScript">
</p>

<p align="center">
  <a href="https://lunoeditor.github.io/luno-editor/"><strong>Live demo</strong></a> ·
  <a href="./CHANGELOG.md">Changelog</a> ·
  <a href="./CONTRIBUTING.md">Contributing</a> ·
  <a href="./SECURITY.md">Security</a>
</p>

---

<p align="center">
  <img src="assets/screenshots/demo.png" width="860" alt="The Solid demo with a theme picker above the editor">
</p>

## Install

```bash
npm install luno-editor-solid luno-editor solid-js @solidjs/web
```

Add `luno-editor-theme` for [ten ready-made themes](https://github.com/lunoeditor/luno-editor-theme).

> Requires **Solid 2**. Solid 1.x is not supported.

## Quick start

```tsx
import { LunoEditor } from 'luno-editor-solid';
import { createSignal } from 'solid-js';
import 'luno-editor/style.css';
import 'luno-editor-theme/midnight.css';

export function Editor() {
  const [html, setHtml] = createSignal('<p>Hello, Luno!</p>');

  return <LunoEditor value={html()} onChange={(next) => setHtml(next)} theme="midnight" />;
}
```

For an uncontrolled editor, pass `defaultValue` instead of `value`.

## Props

Every [`LunoEditor` option](https://github.com/lunoeditor/luno-editor#options) except `data` is a prop, plus:

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `string` | Controlled HTML. **Reactive.** |
| `defaultValue` | `string` | Initial HTML. |
| `readOnly` | `boolean` | **Reactive.** |
| `theme` | `string` | **Reactive.** |
| `onChange` | `(html, editor) => void` | Called after each edit. |
| `onReady` | `(editor) => void` | Gives you the editor instance. |
| `class`, `style` | | Applied to the wrapper element. |

Other options, such as `type`, `language` and `toolbar`, are read once when the editor is created. To change them, remount the component:

```tsx
<Show when={language()} keyed>
  {(lang) => <LunoEditor language={lang} />}
</Show>
```

## Build your own controls

`createLunoEditor()` exposes editor state as reactive reads.

```tsx
import { createLunoEditor, LunoEditor } from 'luno-editor-solid';

export function CustomEditor() {
  const luno = createLunoEditor();

  return (
    <>
      <button
        aria-pressed={luno.isActive('bold') ? 'true' : 'false'}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => luno.execute('bold')}
      >
        Bold
      </button>
      <span>{luno.stats().words} words</span>

      <LunoEditor toolbar={false} onReady={luno.attach} />
    </>
  );
}
```

| Member | Description |
| --- | --- |
| `attach` | Pass to `onReady`. |
| `editor()` | The editor instance, once ready. |
| `isActive(name, value?)` | Whether a format applies at the cursor. |
| `stats()` | `{ words, characters }` |
| `execute(name, ...args)` | Runs a command. |

## Development and demo

The demo and tests use the other two repositories from sibling folders.

```bash
git clone https://github.com/lunoeditor/luno-editor
git clone https://github.com/lunoeditor/luno-editor-theme
git clone https://github.com/lunoeditor/luno-editor-solid

cd luno-editor && npm install && npm run build && cd ..
cd luno-editor-theme && npm install && npm run build && cd ..
cd luno-editor-solid && npm install && npm run dev
```

Then open `http://localhost:5173` to try all ten themes, the three layouts and both languages.

![The demo with the Midnight theme](assets/screenshots/demo-dark.png)

Releasing: bump `version` in `package.json`, then publish a GitHub release. The `Publish to npm` workflow uses [npm trusted publishing](https://docs.npmjs.com/trusted-publishers), so no token is stored. Add this repository and `publish.yml` as a trusted publisher in the package settings on npm, and allow `npm publish`. Publish `luno-editor` first.

## Notes

- The editor is created in the browser. Server-side rendering has not been tested.
- The package ships its JSX source under the `solid` export condition, so your Solid compiler builds it.

## License

[MIT](./LICENSE)
