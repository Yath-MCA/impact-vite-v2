import React from 'react';
import PublicationItemsView from '../../features/publications/PublicationItemsView';
import styles from './BookChapters.module.css';

export default function BookChapters() {
  return (
    <div className={styles.wrap}>
      <PublicationItemsView type="book" />
    </div>
  );
}
