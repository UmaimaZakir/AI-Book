import React from 'react';
import clsx from 'clsx';
import styles from './KeyTakeaway.module.css';

const KeyTakeawayIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
    <path d="M8 12L11 15L16 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function KeyTakeaway({children}) {
  return (
    <div className={clsx('alert alert--success', styles.keyTakeaway)}>
      <div className={styles.keyTakeawayHeader}>
        <KeyTakeawayIcon />
        <span>Key Takeaway</span>
      </div>
      <div className={styles.keyTakeawayContent}>
        {children}
      </div>
    </div>
  );
}