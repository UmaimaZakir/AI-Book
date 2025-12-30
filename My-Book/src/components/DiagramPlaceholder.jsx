import React from 'react';
import clsx from 'clsx';
import styles from './DiagramPlaceholder.module.css';

const DiagramIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
    <path d="M3 9H21M9 21V9H15V21" stroke="currentColor" strokeWidth="2"/>
  </svg>
);

export default function DiagramPlaceholder({description, title = "Diagram"}) {
  return (
    <div className={clsx('alert alert--info', styles.diagramPlaceholder)}>
      <div className={styles.diagramPlaceholderHeader}>
        <DiagramIcon />
        <span>{title}</span>
      </div>
      <div className={styles.diagramPlaceholderContent}>
        <p><strong>Visual Description:</strong> {description}</p>
        <p className={styles.diagramPlaceholderNote}>
          <em>This diagram would visually represent the concept described in the text above.</em>
        </p>
      </div>
    </div>
  );
}