import { useState } from "react";
import Header from "./components/Header.jsx";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";

function App() {
  // The list of all students lives here and is shared with child components via props.
  const [students, setStudents] = useState([]);

  // Returns an error message (string) if it fails, or null if it succeeds.
  const addStudent = (student) => {
    const exists = students.some(
      (s) => s.studentId.toLowerCase() === student.studentId.toLowerCase()
    );
    if (exists) {
      return `Student ID "${student.studentId}" already exists.`;
    }
    setStudents([...students, { id: Date.now(), ...student }]);
    return null;
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  const clearAll = () => {
    if (students.length === 0) return;
    if (window.confirm("Delete ALL student records? This cannot be undone.")) {
      setStudents([]);
    }
  };

  return (
    <div className="app">
      <Header total={students.length} />
      <main className="layout">
        <StudentForm onAdd={addStudent} />
        <StudentList
          students={students}
          onDelete={deleteStudent}
          onClearAll={clearAll}
        />
      </main>
      <footer className="footer">CpE Final Examination · React JS Project</footer>
    </div>
  );
}

export default App;
