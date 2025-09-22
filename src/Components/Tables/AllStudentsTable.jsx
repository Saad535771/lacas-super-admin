import React from 'react'
import {NavLink} from 'react-router-dom'
export default function AllStudentsTable() {
  return (
    <>
    <div className="container shadow rounded bg-white p-4">
        <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb">
                <li className="breadcrumb-item"><NavLink to='/' className='text-decoration-none'>Dashboard</NavLink></li>
                <li className="breadcrumb-item active" aria-current="page"><NavLink to='/business-updates' className='text-decoration-none'>Bussiness Uploads</NavLink></li>
                 <li className="breadcrumb-item active" aria-current="page">All Student</li>
            </ol>
        </nav>

        <h2 className="mb-4">All Student</h2>

        <div className="table-responsive">
            <table className="table table-striped table-bordered text-center table-custom">
                <thead>
                    <tr>
                        <th scope="col">Student ID</th>
                        <th scope="col">Profile</th>
                        <th scope="col">Email</th>
                        <th scope="col">Phone</th>
                        <th scope="col">Total Tuitions</th>
                        <th scope="col">Action (status)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>S001</td>
                        <td><a href="#" className="btn-theme badge rounded-pill px-2 fw-bold text-decoration-none ">View Profile</a></td>
                        <td>s001@email.com</td>
                        <td>123-456-7890</td>
                        <td>2</td>
                        <td><span className="badge bg-success">Active</span></td>
                    </tr>
                    <tr>
                        <td>S002</td>
                        <td><a href="#" className="btn-theme badge rounded-pill px-2 fw-bold text-decoration-none ">View Profile</a></td>
                        <td>s002@email.com</td>
                        <td>123-456-7891</td>
                        <td>1</td>
                        <td><span className="badge bg-warning">Inactive</span></td>
                    </tr>
                    <tr>
                        <td>S003</td>
                        <td><a href="#" className="btn-theme badge rounded-pill px-2 fw-bold text-decoration-none ">View Profile</a></td>
                        <td>s003@email.com</td>
                        <td>123-456-7892</td>
                        <td>3</td>
                        <td><span className="badge bg-success">Active</span></td>
                    </tr>
                    <tr>
                        <td>S004</td>
                        <td><a href="#" className="btn-theme badge rounded-pill px-2 fw-bold text-decoration-none ">View Profile</a></td>
                        <td>s004@email.com</td>
                        <td>123-456-7893</td>
                        <td>1</td>
                        <td><span className="badge bg-danger">Blocked</span></td>
                    </tr>
                    <tr>
                        <td>S005</td>
                        <td><a href="#" className="btn-theme badge rounded-pill px-2 fw-bold text-decoration-none ">View Profile</a></td>
                        <td>s005@email.com</td>
                        <td>123-456-7894</td>
                        <td>4</td>
                        <td><span className="badge bg-success">Active</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
   
    </>
  )
}
