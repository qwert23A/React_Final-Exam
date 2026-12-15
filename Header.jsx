function Header({ total }) {
  return (
    <header className="header">
      <div>
        <h1>🎓 Student Information System</h1>
        <p>Add, view, and manage student records</p>
      </div>
      <div className="badge">
        <span className="badge-number">{total}</span>
        <span className="badge-label">{total === 1 ? "Student" : "Students"}</span>
      </div>
    </header>
  );
}

export default Header;
