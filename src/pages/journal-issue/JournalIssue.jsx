import React from 'react';
import PublicationItemsView from '../../features/publications/PublicationItemsView';
import styles from './JournalIssue.module.css';

export default function JournalIssue() {
  return (
    <div className={styles.wrap}>
      <PublicationItemsView type="journal" />
    </div>
  );
}
