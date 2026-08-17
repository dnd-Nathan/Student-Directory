import StudentCard from './StudentCard';

export default function StudentDirectory({ students }) {
  return (
    <div>
      <h2>Student Directory</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        {students.map((student) => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>
    </div>
  );
}
