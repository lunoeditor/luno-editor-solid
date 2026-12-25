import { render } from '@solidjs/web';
import { createSignal, flush } from 'solid-js';
import { describe, expect, it } from 'vitest';
import { createLunoEditor, LunoEditor, type CoreEditor } from '../src';

describe('<LunoEditor>', () => {
  it('syncs props both ways and destroys the editor on dispose', () => {
    const [value, setValue] = createSignal('<p>one</p>');
    const [readOnly, setReadOnly] = createSignal(false);
    const [theme, setTheme] = createSignal('paper');
    const changes: string[] = [];
    const api = createLunoEditor();
    let core!: CoreEditor;
    let destroyed = false;

    const root = document.body.appendChild(document.createElement('div'));
    const dispose = render(
      () => (
        <LunoEditor
          value={value()}
          readOnly={readOnly()}
          theme={theme()}
          onChange={(html) => changes.push(html)}
          onReady={(editor) => {
            core = editor;
            api.attach(editor);
            editor.on('destroy', () => (destroyed = true));
          }}
        />
      ),
      root,
    );
    flush();
    expect(core.getData()).toBe('<p>one</p>');
    expect(core.element.getAttribute('data-luno-theme')).toBe('paper');

    setValue('<p>two</p>');
    flush();
    expect(core.getData()).toBe('<p>two</p>');
    expect(changes).toEqual([]);

    api.execute('selectAll');
    api.execute('bold');
    flush();
    expect(changes.at(-1)).toBe('<p><strong>two</strong></p>');
    expect(api.isActive('bold')).toBe(true);
    expect(api.stats().words).toBe(1);

    setReadOnly(true);
    setTheme('nord');
    flush();
    expect(core.isReadOnly).toBe(true);
    expect(core.element.getAttribute('data-luno-theme')).toBe('nord');

    dispose();
    flush();
    expect(destroyed).toBe(true);
    expect(api.editor()).toBeUndefined();
    root.remove();
  });
});
