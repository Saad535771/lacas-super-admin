import React from 'react'
import {NavLink} from 'react-router-dom'
export default function PendingCasesTable() {
  return (
    <>
     <div className="container-fluid p-4">
        <div>
            <h1>Pending Cases</h1>
            <hr />
        </div>
        <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="d-flex align-items-center me-4">
                <label for="studentId" className="form-label mb-0 me-2 fw-bold">Student ID</label>
                <input type="text" className="form-control w-50" id="studentId"/>
            </div>
            <div className="d-flex align-items-center justify-content-end">
                <label for="tutorId" className="form-label mb-0 me-2 fw-bold">Tutor ID</label>
                <input type="text" className="form-control w-50" id="tutorId" />
            </div>
        </div>
            <div className='my-4 d-flex justify-content-end'>
                <NavLink className='btn-theme text-decoration-none rounded-pill' to='/bussiness-uploads/add-new-entry'>Add New</NavLink>
            </div>
        
        <div className="table-responsive">
            <table className="table table-striped text-center">
                <thead className="table-header-custom">
                    <tr>
                        <th scope="col">Date</th>
                        <th scope="col">Student ID</th>
                        <th scope="col">Country</th>
                        <th scope="col">Class</th>
                        <th scope="col">Subject</th>
                        <th scope="col">Time Slot</th>
                        <th scope="col">Days / Week</th>
                        <th scope="col">Tutor fee</th>
                        <th scope="col">Estimated fee</th>
                        <th scope="col">Student feedback</th>
                        <th scope="col">Parents Requirement</th>
                        <th scope="col">Demo</th>
                        <th scope="col">Status</th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>2023-10-27</td>
                        <td>S001</td>
                        <td>USA</td>
                        <td>9th Grade</td>
                        <td>Math</td>
                        <td>5:00 PM</td>
                        <td>3</td>
                        <td>$200</td>
                        <td>$250</td>
                        <td>Good</td>
                        <td>None</td>
                        <td>Yes</td>
                        <td>Active</td>
                        <td><a href="#" className="btn btn-sm btn-theme text-white">Edit</a></td>
                    </tr>
                    <tr>
                        <td>2023-10-27</td>
                        <td>S002</td>
                        <td>UK</td>
                        <td>10th Grade</td>
                        <td>Physics</td>
                        <td>6:30 PM</td>
                        <td>5</td>
                        <td>$300</td>
                        <td>$350</td>
                        <td>Excellent</td>
                        <td>Weekend classes</td>
                        <td>No</td>
                        <td>Pending</td>
                        <td><a href="#" className="btn btn-sm btn-theme text-white">Edit</a></td>
                    </tr>
                    <tr>
                        <td>2023-10-27</td>
                        <td>S003</td>
                        <td>Canada</td>
                        <td>7th Grade</td>
                        <td>English</td>
                        <td>4:00 PM</td>
                        <td>4</td>
                        <td>$180</td>
                        <td>$220</td>
                        <td>Fair</td>
                        <td>Online only</td>
                        <td>Yes</td>
                        <td>Inactive</td>
                        <td><a href="#" className="btn btn-sm btn-theme text-white">Edit</a></td>
                    </tr>
                    <tr>
                        <td>2023-10-27</td>
                        <td>S004</td>
                        <td>Pakistan</td>
                        <td>O Level</td>
                        <td>Chemistry</td>
                        <td>7:00 PM</td>
                        <td>3</td>
                        <td>$250</td>
                        <td>$280</td>
                        <td>Very Good</td>
                        <td>Prefers female tutor</td>
                        <td>Yes</td>
                        <td>Active</td>
                        <td><a href="#" className="btn btn-sm btn-theme text-white">Edit</a></td>
                    </tr>
                </tbody>
            </table>
        </div>
        
    </div>
    
    </>
  )
}
