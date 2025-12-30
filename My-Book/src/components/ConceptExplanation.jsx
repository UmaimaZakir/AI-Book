import React from 'react';
import clsx from 'clsx';
import styles from './ConceptExplanation.module.css';

const ConceptIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.5 3.5L14.5 3.5M9.5 20.5L14.5 20.5M9.5 8.5L14.5 8.5M9.5 15.5L14.5 15.5M5 20.5V3.5H19V20.5H5Z"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function ConceptExplanation({children}) {
  return (
    <div className={clsx('alert alert--primary', styles.conceptExplanation)}>
      <div className={styles.conceptExplanationHeader}>
        <ConceptIcon />
        <span>Concept Explanation</span>
      </div>
      <div className={styles.conceptExplanationContent}>
        {children}
      </div>
    </div>
  );
}