import { themes, type ThemeName } from 'luno-editor-theme';
import { createMemo, createSignal, For, Show } from 'solid-js';
import { createLunoEditor, LunoEditor } from '../src';
import logo from '../assets/logo.svg';
import { people, sample } from './sample';

type EditorType = 'classic' | 'inline' | 'balloon';
type Language = 'vi' | 'en';

export function App() {
  const [theme, setTheme] = createSignal<ThemeName>('aurora');
  const [type, setType] = createSignal<EditorType>('classic');
  const [language, setLanguage] = createSignal<Language>('en');
  const [readOnly, setReadOnly] = createSignal(false);
  const [html, setHtml] = createSignal(sample);
  const [output, setOutput] = createSignal<'html' | 'markdown'>('html');
  const luno = createLunoEditor();

  // `type` and `language` are creation options, so a change remounts the editor.
  const setup = createMemo(() => ({ type: type(), language: language() }), {
    equals: (a, b) => a.type === b.type && a.language === b.language,
  });

  const code = () => {
    const current = html();
    const editor = luno.editor();
    if (output() === 'html' || !editor) return current;
    return editor.getMarkdown();
  };

  return (
    <main class={themes.find((t) => t.name === theme())?.dark ? 'page dark' : 'page'}>
      <header>
        <h1>
          <img src={logo} width="32" height="32" alt="" />
          Luno Editor
        </h1>
        <p>An open-source rich text editor with ten themes and Solid bindings.</p>
      </header>

      <div class="themes" role="group" aria-label="Themes">
        <For each={themes}>
          {(item) => (
            <button
              type="button"
              class="theme"
              aria-pressed={theme() === item.name ? 'true' : 'false'}
              title={item.description}
              onClick={() => setTheme(item.name)}
            >
              <span
                class="dot"
                style={{ background: `conic-gradient(${item.swatch[0]} 0 33%, ${item.swatch[1]} 0 66%, ${item.swatch[2]} 0)` }}
              />
              {item.label}
            </button>
          )}
        </For>
      </div>

      <div class="options">
        <label>
          Type
          <select value={type()} onChange={(e) => setType(e.currentTarget.value as EditorType)}>
            <option value="classic">Classic</option>
            <option value="inline">Inline</option>
            <option value="balloon">Balloon</option>
          </select>
        </label>
        <label>
          Language
          <select value={language()} onChange={(e) => setLanguage(e.currentTarget.value as Language)}>
            <option value="en">English</option>
            <option value="vi">Tiếng Việt</option>
          </select>
        </label>
        <label>
          <input type="checkbox" checked={readOnly()} onChange={(e) => setReadOnly(e.currentTarget.checked)} />
          Read-only
        </label>
        <span class="status">
          {luno.isActive('bold') ? 'Bold · ' : ''}
          {luno.stats().words} words
        </span>
      </div>

      <Show when={setup()} keyed>
        {(config) => (
          <LunoEditor
            class="host"
            type={config.type}
            language={config.language}
            statusBar
            theme={theme()}
            readOnly={readOnly()}
            value={html()}
            onChange={(next) => setHtml(next)}
            onReady={luno.attach}
            placeholder="Write something…"
            mention={{
              feed: (query) => people.filter((p) => p.label.toLocaleLowerCase().startsWith(query.toLocaleLowerCase())),
            }}
            autosave={{ save: (data) => localStorage.setItem('luno-demo', data) }}
          />
        )}
      </Show>

      <section class="output">
        <div class="tabs">
          <button type="button" aria-pressed={output() === 'html' ? 'true' : 'false'} onClick={() => setOutput('html')}>
            HTML
          </button>
          <button
            type="button"
            aria-pressed={output() === 'markdown' ? 'true' : 'false'}
            onClick={() => setOutput('markdown')}
          >
            Markdown
          </button>
        </div>
        <pre>{code()}</pre>
      </section>
    </main>
  );
}
