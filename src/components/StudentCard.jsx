function StudentCard({ name, age, course }) {
  return (
    <div className="student-card">
      <h3>{name}</h3>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Course:</strong> {course}</p>
    </div>
  );
}

export default StudentCard;