import {NavLink} from 'react-router-dom';
const BussinessUpdates = () => {

  const stats = {
    newCases: 10000,
    pendingCases: 500,
    solvedCases: 50000,
    rejectedCases: 100
  };
  return (
    <div className="container mt-5 p-4 border rounded shadow-lg bg-light">
      {/* Top Navigation Buttons */}
      <div className="d-flex justify-content-center gap-2 mb-4">
        <NavLink to='/bussiness-uploads/new-cases' className="btn btn-theme rounded-pill fw-bold shadow-sm">New Cases</NavLink>
        <NavLink to='/bussiness-uploads/pending-cases' className="btn btn-theme rounded-pill fw-bold shadow-sm">Pending's Cases</NavLink>
        <NavLink to='/bussiness-uploads/solved-cases' className="btn btn-theme rounded-pill fw-bold shadow-sm">Solved Cases</NavLink>
        <NavLink to='/bussiness-uploads/rejected-cases' className="btn btn-theme rounded-pill fw-bold shadow-sm">Rejected Cases</NavLink>
        <NavLink to='/bussiness-uploads/all-students' className="btn btn-theme rounded-pill fw-bold shadow-sm">All Stundents</NavLink>

      </div>
      <hr className="my-4" />

      {/* New Case Entry Button */}
      <div className="d-flex justify-content-center mb-5">
        <NavLink to='/bussiness-uploads/add-new-entry' className="btn btn-theme rounded-pill btn-sm fw-bold  shadow-sm">New Case Entry</NavLink>
      </div>

      <hr className="my-4" />

      {/* All Stats Section */}
      <div className="text-center mb-4">
        <h4 className="badge btn-primary text-white p-3 rounded-pill">All stats of our Business</h4>
      </div>

      {/* Stats Table */}
      <div className="table-responsive">
        <table className="table table-bordered table-striped text-center">
          <thead className="">
            <tr>
              <th>New Cases</th>
              <th>Pending's Cases</th>
              <th>Solved cases</th>
              <th>Rejected cases</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><h5 className="mb-0 text-muted">{stats.newCases}</h5></td>
              <td><h5 className="mb-0 text-warning">{stats.pendingCases}</h5></td>
              <td><h5 className="mb-0 text-success">{stats.solvedCases}</h5></td>
              <td><h5 className="mb-0 text-danger">{stats.rejectedCases}</h5></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default BussinessUpdates;