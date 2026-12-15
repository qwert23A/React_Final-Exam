import StudentItem from "./StudentItem.jsx";

function StudentList({ students, onDelete, onClearAll }) {
  return (
    <section className="card">
      <div className="list-header">
        <h2>Student Records</h2>
        <button
          className="btn btn-clear"
          onClick={onClearAll}
          disabled={students.length === 0}
        >
          Clear All
        </button>
      </div>

      {students.length === 0 ? (
        <div className="empty">
          <p>📭 No student records yet.</p>
          <small>Use the form to add your first student.</small>
        </div>
      ) : (
        <ul className="student-list">
          {students.map((student) => (
            <StudentItem key={student.id} student={student} onDelete={onDelete} />
          ))}
        </ul>
      )}
    </section>
  );
}

export default StudentList;
