import { useState } from "react";

function StudentForm({ onAdd }) {
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [course, setCourse] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmed = {
      name: name.trim(),
      studentId: studentId.trim(),
      course: course.trim(),
    };

    if (!trimmed.name || !trimmed.studentId || !trimmed.course) {
      setError("Please fill in all fields.");
      return;
    }

    const result = onAdd(trimmed);
    if (result) {
      setError(result);
      return;
    }

    // Success: reset the form
    setName("");
    setStudentId("");
    setCourse("");
    setError("");
  };

  return (
    <section className="card">
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Full Name
          <input
            type="text"
            placeholder="e.g. Juan Dela Cruz"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label>
          Student ID
          <input
            type="text"
            placeholder="e.g. 2024-0001"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />
        </label>

        <label>
          Course
          <input
            type="text"
            placeholder="e.g. BSCpE"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />
        </label>

        {error && <p className="error">⚠ {error}</p>}

        <button type="submit" className="btn btn-primary">
          + Add Student
        </button>
      </form>
    </section>
  );
}

export default StudentForm;
