function CourseCard({ title, instructor, duration, level }) {
  return (
    <div className="course-card">
      <span className="course-level">{level}</span>
      <h3>{title}</h3>
      <p><strong>Instructor:</strong> {instructor}</p>
      <p><strong>Duration:</strong> {duration}</p>
    </div>
  );
}

export default CourseCard;