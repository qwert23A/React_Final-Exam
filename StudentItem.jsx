function StudentItem({ student, onDelete }) {
  const initial = student.name.charAt(0).toUpperCase();

  return (
    <li className="student">
      <div className="avatar">{initial}</div>
      <div className="student-info">
        <strong>{student.name}</strong>
        <span>ID: {student.studentId}</span>
        <span className="course-tag">{student.course}</span>
      </div>
      <button
        className="btn btn-delete"
        onClick={() => onDelete(student.id)}
        aria-label={`Delete ${student.name}`}
      >
        Delete
      </button>
    </li>
  );
}

export default StudentItem;
