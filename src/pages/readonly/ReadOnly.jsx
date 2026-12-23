import React from 'react';
import DashboardShell from '../../components/layout/DashboardShell';
import EditorCanvas from '../../features/editor/components/EditorCanvas';
import styles from './ReadOnly.module.css';

export default function ReadOnly() {
  return (
    <DashboardShell
      title="Read-Only Document View"
      subtitle="Locked document rendered with EditorCanvas (readOnly={true})"
      statusText="Document locked (read-only)"
    >
      <div className={styles.wrap}>
        <EditorCanvas
          readOnly
          initialHtml="<h3>Locked Manuscript Preview</h3><p>This document is currently locked for review.</p>"
        />
      </div>
    </DashboardShell>
  );
}
