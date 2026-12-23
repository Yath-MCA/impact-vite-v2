import React, { useState } from 'react';
import DashboardShell from '../../components/layout/DashboardShell';
import EditorCanvas from '../../features/editor/components/EditorCanvas';
import DialogRegistry from '../../features/editor/dialogs/DialogRegistry';
import styles from './Editor.module.css';

export default function Editor() {
  const [mode, setMode] = useState('ckeditor4');
  const [activeDialog, setActiveDialog] = useState(null);

  return (
    <DashboardShell
      title="Editor Workspace"
      subtitle="CKEditor 4 / Summernote Lite / Tiptap ready"
      headerActions={
        <>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="rounded border border-slate-300 bg-white px-2 py-1 text-xs"
          >
            <option value="ckeditor4">CKEditor 4</option>
            <option value="summernote">Summernote Lite</option>
          </select>
          <button
            type="button"
            onClick={() => setActiveDialog('MetadataDialog')}
            className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs"
          >
            Open Sample Dialog
          </button>
        </>
      }
      statusText={`Active editor mode: ${mode}`}
    >
      <div className={styles.wrap}>
        <EditorCanvas mode={mode} />
        <DialogRegistry
          activeDialog={activeDialog}
          onClose={() => setActiveDialog(null)}
        />
      </div>
    </DashboardShell>
  );
}
