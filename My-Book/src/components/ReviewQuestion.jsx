import React from 'react';
import clsx from 'clsx';
import styles from './ReviewQuestion.module.css';

const QuestionIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
    <path d="M8 10C8 8.34315 9.34315 7 11 7H13C14.6569 7 16 8.34315 16 10C16 11.099 15.3707 12.0392 14.4997 12.4999C14.8328 13.333 15 14.2464 15 15.1818M12 17H12.01"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export default function ReviewQuestion({children}) {
  return (
    <div className={clsx('alert alert--secondary', styles.reviewQuestion)}>
      <div className={styles.reviewQuestionHeader}>
        <QuestionIcon />
        <span>Review Question</span>
      </div>
      <div className={styles.reviewQuestionContent}>
        {children}
      </div>
    </div>
  );
}