import { useRef, useEffect } from 'react';
import { EditorView, keymap, lineNumbers } from '@codemirror/view';
import { EditorState } from '@codemirror/state';
import { python } from '@codemirror/lang-python';
import { oneDark } from '@codemirror/theme-one-dark';
import { defaultKeymap, history, historyKeymap } from '@codemirror/commands';
import { closeBrackets } from '@codemirror/autocomplete';
import { highlightSelectionMatches } from '@codemirror/search';

interface CodeEditorProps {
  code: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  minHeight?: string;
}

export default function CodeEditor({
  code,
  onChange,
  readOnly = false,
  minHeight = '200px',
}: CodeEditorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const updateListener = EditorView.updateListener.of((update) => {
      if (update.docChanged && onChange) {
        onChange(update.state.doc.toString());
      }
    });

    const state = EditorState.create({
      doc: code,
      extensions: [
        python(),
        oneDark,
        lineNumbers(),
        highlightSelectionMatches(),
        closeBrackets(),
        history(),
        keymap.of([...defaultKeymap, ...historyKeymap]),
        EditorView.editable.of(!readOnly),
        EditorState.readOnly.of(readOnly),
        updateListener,
        EditorView.theme({
          '&': { fontFamily: "'Fira Code', monospace", fontSize: '14px', minHeight },
          '.cm-scroller': { fontFamily: "'Fira Code', monospace" },
          '.cm-content': { caretColor: '#00ff9c' },
          '.cm-cursor': { borderLeftColor: '#00ff9c' },
          '.cm-selectionBackground': { backgroundColor: '#00ff9c33 !important' },
        }),
        EditorView.darkTheme.of(true),
      ],
    });

    const view = new EditorView({
      state,
      parent: containerRef.current,
    });

    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
  }, []);

  useEffect(() => {
    const view = viewRef.current;
    if (!view || !onChange) return;
    const current = view.state.doc.toString();
    if (current !== code) {
      view.dispatch({
        changes: { from: 0, to: current.length, insert: code },
      });
    }
  }, [code]);

  return (
    <div
      ref={containerRef}
      className="rounded-xl overflow-hidden border border-white/10"
      style={{ minHeight }}
    />
  );
}
