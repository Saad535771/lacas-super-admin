const AllStudentsTable = () => {
  const students = [
    { sr: 1, studentId: 'S-001', name: 'John Doe', class: 'Class A', subject: 'Math' },
    { sr: 2, studentId: 'S-002', name: 'Jane Smith', class: 'Class B', subject: 'Physics' },
    { sr: 3, studentId: 'S-003', name: 'Bob Johnson', class: 'Class A', subject: 'Chemistry' },
    { sr: 4, studentId: 'S-004', name: 'Alice Williams', class: 'Class C', subject: 'Biology' },
    { sr: 5, studentId: 'S-005', name: 'Michael Brown', class: 'Class B', subject: 'History' },
  ];

  return (
    <div className="container mt-5 p-4 border rounded shadow-sm bg-light">
      {/* Header and Add New button */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold text-dark fw-bold">All Students:</h4>
        <button className="btn btn-theme text-white rounded-pill">Add new student</button>
      </div>
      <hr className="my-4" />
      {/* Search and Filter Section */}
      <div className="row g-3 align-items-center mb-4">
        <div className="col-auto">
          <label htmlFor="studentId" className="col-form-label fw-bold">Student ID:</label>
        </div>
        <div className="col-md-4 col-sm-6">
          <input type="text" id="studentId" className="form-control" placeholder="Dropdown / search" />
        </div>
        
        <div className="col-auto">
          <label htmlFor="classDropdown" className="col-form-label fw-bold">Class:</label>
        </div>
        <div className="col-md-3 col-sm-6">
          <select className="form-select" id="classDropdown">
            <option>8th</option>
            <option>6th</option>
            <option>7th</option>
            <option>10th</option>
            <option>9th</option>

          </select>
        </div>

        <div className="col-auto">
          <button className="btn btn-theme px-3 rounded-pill">Check</button>
        </div>
      </div>
      <hr className="my-4" />

      {/* Students Table */}
      <div className="table-responsive my-2">
        <table className="table table-bordered table-striped">
          <thead className="table-light text-white">
            <tr>
              <th>Sr#</th>
              <th>Student ID</th>
              <th>Name</th>
              <th>Class</th>
              <th>Subject</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.sr}>
                <td>{student.sr}</td>
                <td>{student.studentId}</td>
                <td>{student.name}</td>
                <td>{student.class}</td>
                <td>{student.subject}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllStudentsTable;