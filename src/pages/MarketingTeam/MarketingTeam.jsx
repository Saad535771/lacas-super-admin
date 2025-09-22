import React, { useState } from 'react';
import {NavLink} from 'react-router-dom';
 function MarketingTeam() {
  const [staff, setStaff] = useState([
    {
      id: 1,
      image: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
      name: 'Edulab',
      email: 'edulab.admin@gmail.com',
      phone: '01789882515',
      roles: ['Admin', 'Super Admin'],
    },
    {
      id: 2,
      image: 'https://i.pravatar.cc/150?img=1',
      name: 'Academine',
      email: 'admin@gmail.com',
      phone: '+1406-558-4308',
      roles: ['Admin', 'Demo'],
    },
  ]);

  // This function would handle opening an edit modal or a form
  const handleEdit = (staffId) => {
    alert(`Editing staff member with ID: ${staffId}`);
    // In a real app, you would open a modal here and pass the staff data.
  };

  return (
    <div className="bg-light min-vh-100 p-4">
      {/* Header Section */}
      <div className="d-flex justify-content-between align-items-center bg-white p-4 rounded-3 shadow-sm mb-4">
        <div>
          <h1 className="fs-4 fw-semibold text-dark">Staff List</h1>
          <div className="d-flex align-items-center small text-muted mt-1">
            <NavLink className='text-decoration-none text-muted' to='/'>Dashboard</NavLink>
            <span className="mx-2 text-secondary">»</span>
            <span>Staff</span>
          </div>
        </div>
        <NavLink to='/marketing-team/add-staff' className="btn btn-theme d-flex align-items-center gap-2 px-3 py-2">
          {/* Plus icon from Bootstrap Icons */}
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-plus-lg" viewBox="0 0 16 16">
            <path fillRule="evenodd" d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2Z" />
          </svg>
          <span>Add new</span>
        </NavLink>
      </div>
      
      {/* Staff Table Section */}
      <div className="card border-0 shadow-sm rounded-3">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table mb-0">
              <thead>
                <tr>
                  <th scope="col" className="text-secondary fw-normal">
                    Profile Image
                  </th>
                  <th scope="col" className="text-secondary fw-normal">
                    Name
                  </th>
                  <th scope="col" className="text-secondary fw-normal">
                    Email
                  </th>
                  <th scope="col" className="text-secondary fw-normal">
                    Phone
                  </th>
                  <th scope="col" className="text-secondary fw-normal">
                    Roles
                  </th>
                  <th scope="col" className="text-secondary fw-normal">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {staff.map((member) => (
                  <tr key={member.id}>
                    <td className="align-middle px-4 py-3">
                      <img
                        className="rounded-circle"
                        src={member.image}
                        alt={`${member.name}'s profile`}
                        style={{ width: '40px', height: '40px' }}
                      />
                    </td>
                    <td className="align-middle text-dark fw-bold px-4 py-3">
                      {member.name}
                    </td>
                    <td className="align-middle text-muted px-4 py-3">
                      {member.email}
                    </td>
                    <td className="align-middle text-muted px-4 py-3">
                      {member.phone}
                    </td>
                    <td className="align-middle text-muted px-4 py-3">
                      {member.roles.join(', ')}
                    </td>
                    <td className="align-middle px-4 py-3">
                      <button
                        onClick={() => handleEdit(member.id)}
                        className="btn btn-sm btn-link text-muted"
                      >
                       <i className="bi bi-pen" width="20" height="20"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
export default MarketingTeam