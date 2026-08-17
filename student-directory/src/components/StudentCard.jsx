import styles from './StudentCard.module.css';

export default function StudentCard({ student }) {
  const { name, course, yearLevel, status, gwa } = student;

  const isOnProbation = status === 'On Probation';
  const isDeansLister = gwa <= 1.75;

  const cardClassName = isOnProbation
    ? `${styles.card} ${styles.probation}`
    : styles.card;

  return (
    <div className={cardClassName}>
      <h3>{name}</h3>
      <p>{course} — Year {yearLevel}</p>
      <p>Status: {isOnProbation ? 'On Probation' : status}</p>
      <p>GWA: {gwa}</p>
      {isDeansLister && <span className={styles.badge}>Dean's Lister</span>}
    </div>
  );
}
