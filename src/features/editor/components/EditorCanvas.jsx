"use no memo";
import React, { useEffect, useRef } from 'react';
import { EditorEngine } from '../../../core/EditorEngine';

/**
 * Legacy-ref editor wrapper opted out of React Compiler ("use no memo").
 * Reused by Editor.jsx and ReadOnly.jsx.
 */
export default function EditorCanvas({
  mode = 'ckeditor4',
  initialHtml = '<p>Draft content ready for editing...</p>',
  readOnly = false,
}) {
  const engineRef = useRef(null);
  const editorId = `cms-editor-${mode}`;

  useEffect(() => {
    if (readOnly) return undefined;
    const engine = new EditorEngine(mode);
    engineRef.current = engine;
    engine.mount(editorId, initialHtml);
    return () => engine.destroy();
  }, [mode, initialHtml, readOnly, editorId]);

  if (readOnly) {
    return (
      <div
        className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700"
        dangerouslySetInnerHTML={{ __html: initialHtml }}
      />
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3">
      <textarea
        id={editorId}
        defaultValue={initialHtml}
        className="min-h-[260px] w-full rounded border border-slate-200 p-2 text-sm"
      />
      <p className="mt-2 text-xs text-slate-500">
        Copy local vendor assets into <code>public/vendor/</code> and uncomment tags in{' '}
        <code>index.html</code> to activate {mode}.
      </p>
    </div>
  );
}
