import clsx from 'clsx';
import styles from './LearningObjective.module.css';

const LearningObjectiveIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 12L11 14L15 10M5 19H19C20.1046 19 21 18.1046 21 17V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19Z"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function LearningObjective({children}) {
  return (
    <div className={clsx('alert alert--info', styles.learningObjective)}>
      <div className={styles.learningObjectiveHeader}>
        <LearningObjectiveIcon />
        <span>Learning Objective</span>
      </div>
      <div className={styles.learningObjectiveContent}>
        {children}
      </div>
    </div>
  );
}