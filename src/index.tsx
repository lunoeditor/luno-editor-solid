import type { JSX } from '@solidjs/web';
import { LunoEditor as CoreEditor, type CommandName, type LunoOptions } from 'luno-editor';
import { createEffect, createSignal, onSettled, type Accessor } from 'solid-js';

export type { CoreEditor };

/**
 * `value`, `readOnly` and `theme` are reactive. The other options are read once,
 * when the editor is created; remount the component to change them.
 */
export interface LunoEditorProps extends Omit<LunoOptions, 'data' | 'onChange' | 'onReady'> {
  /** Controlled HTML content. */
  value?: string;
  /** Initial content of an uncontrolled editor. */
  defaultValue?: string;
  onChange?: (html: string, editor: CoreEditor) => void;
  onReady?: (editor: CoreEditor) => void;
  class?: string;
  style?: JSX.CSSProperties | string;
}

export function LunoEditor(props: LunoEditorProps) {
  let host!: HTMLDivElement;
  let editor: CoreEditor | undefined;

  onSettled(() => {
    const { value, defaultValue, onChange, onReady, class: _class, style: _style, ...options } = props;
    editor = new CoreEditor(host, {
      ...options,
      data: value ?? defaultValue ?? '',
      onChange: (html, instance) => props.onChange?.(html, instance),
    });
    props.onReady?.(editor);
    return () => {
      editor?.destroy();
      editor = undefined;
    };
  });

  createEffect(
    () => props.value,
    (value) => {
      // The equality check breaks the onChange -> value -> setData loop.
      if (editor && value !== undefined && value !== editor.getData()) editor.setData(value, { silent: true });
    },
  );
  createEffect(
    () => !!props.readOnly,
    (readOnly) => {
      if (editor && editor.isReadOnly !== readOnly) editor.setReadOnly(readOnly);
    },
  );
  createEffect(
    () => props.theme,
    (theme) => {
      editor?.setTheme(theme ?? null);
    },
  );

  return <div ref={host} class={props.class} style={props.style} />;
}

/**
 * Reactive access to an editor, for building your own controls.
 * Pass `attach` to `<LunoEditor onReady>`.
 */
export function createLunoEditor() {
  const [editor, setEditor] = createSignal<CoreEditor | undefined>(undefined, { ownedWrite: true });
  const [version, setVersion] = createSignal(0, { ownedWrite: true });

  const attach = (instance: CoreEditor) => {
    setEditor(() => instance);
    instance.on('update', () => setVersion((v) => v + 1));
    instance.on('destroy', () => setEditor(() => undefined));
  };

  /** Reading through this re-runs the caller after every editor transaction. */
  const track = <T,>(read: (editor: CoreEditor) => T, fallback: T): T => {
    version();
    const current = editor();
    return current ? read(current) : fallback;
  };

  return {
    editor: editor as Accessor<CoreEditor | undefined>,
    attach,
    isActive: (name: string, value?: unknown) => track((e) => e.isActive(name, value), false),
    stats: () => track((e) => e.getStats(), { words: 0, characters: 0 }),
    execute: (name: CommandName | (string & {}), ...args: unknown[]) => editor()?.execute(name, ...args) ?? false,
  };
}
