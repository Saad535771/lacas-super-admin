import React from 'react'
import {NavLink} from 'react-router-dom';
export default function SolvedCases() {
  return (
    <>
    <div clasName='container p-4'>
        <div clasName=' d-flex justify-content-between'>
         <h1 clasName='my-2 mx-3'>
            SolvedCases
            <hr />
            </h1>
             <div className="">
            <h5 className="mb-3 fw-bold">Student Profile</h5>
            <div className="profile-line"></div>
            <div className="row">
            <div className="col-12">
                <div className="d-flex align-items-start">
                    <div className="profile-image-box bg-light"></div>
                    <form className="row g-3 flex-grow-1">
                        <div className="col-md-6 col-12">
                            <label for="studentName" className="form-label">Student Name</label>
                            <input type="text" className="form-control" id="studentName"/>
                        </div>
                        <div className="col-md-6 col-12">
                            <label for="studentID" className="form-label">Student ID</label>
                            <input type="text" className="form-control" id="studentID"/>
                        </div>

                        <div className="col-md-6 col-12">
                            <label for="parentID" className="form-label">Parent ID</label>
                            <input type="text" className="form-control" id="parentID"/>
                        </div>
                        <div className="col-md-6 col-12">
                            <label for="class" className="form-label">Class</label>
                            <input type="text" className="form-control" id="class"/>
                        </div>

                        <div className="col-md-6 col-12">
                            <label for="subject" className="form-label">Subject</label>
                            <input type="text" className="form-control" id="subject"/>
                        </div>
                        <div className="col-md-6 col-12">
                            <label for="timeSlot" className="form-label">Time slot</label>
                            <input type="text" className="form-control" id="timeSlot"/>
                        </div>

                        <div className="col-md-6 col-12">
                            <label for="daysInWeek" className="form-label">Days in week</label>
                            <input type="text" className="form-control" id="daysInWeek"/>
                        </div>
                        <div className="col-md-6 col-12">
                            <label for="address" className="form-label">Address</label>
                            <input type="text" className="form-control" id="address"/>
                        </div>
                    </form>
                </div>
            </div>
            <div clasName='my-2'>
            <button className="btn btn-theme rounded-pill my-3">save</button>
            </div>
        </div>
        <div clasName='my-2'>
                <div className="me-3 my-2 mb-sm-0 d-flex justify-content-end">
                    <button className="btn btn-theme rounded-pill">Add new Subject</button>
                </div>
                <div className="me-3 my-2 mb-sm-0 d-flex justify-content-end">
                    <button className="btn btn-theme rounded-pill">Add new Tutor</button>
                </div>
        </div>
            <div className="d-flex justify-content-end align-items-center mt-3 flex-column flex-sm-row">
                <div className="d-flex align-items-center mb-2 mb-sm-0">
                    <span className="me-2 fw-bold">Tutor ID:</span>
                    <input type="text" className="form-control me-2" />
                    <span className="me-2 fw-bold">Subject:</span>
                    <input type="text" className="form-control" />
                </div>
            </div>
        </div>
            <div clasName='py-3'>
            <NavLink to='/bussiness-uploads/add-new-entry' className='btn-theme rounded-pill text-decoration-none my-3 px-2'>Add New</NavLink>
            </div>
        </div>
    <div className="container-fluid p-4">
        <div className="table-responsive">
            <table className="table table-striped table-bordered text-center table-custom">
                <thead>
                    <tr>
                        <th scope="col">Date</th>
                        <th scope="col">Student ID</th>
                        <th scope="col">Teacher ID</th>
                        <th scope="col">Country</th>
                        <th scope="col">Class</th>
                        <th scope="col">Subject</th>
                        <th scope="col">Time Slot</th>
                        <th scope="col">Days / Week</th>
                        <th scope="col">Tutor fee</th>
                        <th scope="col">Stated date</th>
                        <th scope="col">End date</th>
                        <th scope="col">Student feedback</th>
                        <th scope="col">Parents Requirement</th>
                        <th scope="col">Demo</th>
                        <th scope="col">Status</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>2023-10-27</td>
                        <td>S001</td>
                        <td>T01</td>
                        <td>USA</td>
                        <td>9th Grade</td>
                        <td>Math</td>
                        <td>5:00 PM</td>
                        <td>3</td>
                        <td>$200</td>
                        <td>2023-11-01</td>
                        <td>2024-01-01</td>
                        <td>Good</td>
                        <td>None</td>
                        <td>Yes</td>
                        <td>Active</td>
                    </tr>
                    <tr>
                        <td>2023-10-27</td>
                        <td>S002</td>
                        <td>T02</td>
                        <td>UK</td>
                        <td>10th Grade</td>
                        <td>Physics</td>
                        <td>6:30 PM</td>
                        <td>5</td>
                        <td>$300</td>
                        <td>2023-11-05</td>
                        <td>2024-02-05</td>
                        <td>Excellent</td>
                        <td>Weekend classes</td>
                        <td>No</td>
                        <td>Pending</td>
                    </tr>
                    <tr>
                        <td>2023-10-27</td>
                        <td>S003</td>
                        <td>T03</td>
                        <td>Canada</td>
                        <td>7th Grade</td>
                        <td>English</td>
                        <td>4:00 PM</td>
                        <td>4</td>
                        <td>$180</td>
                        <td>2023-11-10</td>
                        <td>2024-03-10</td>
                        <td>Fair</td>
                        <td>Online only</td>
                        <td>Yes</td>
                        <td>Inactive</td>
                    </tr>
                    <tr>
                        <td>2023-10-27</td>
                        <td>S004</td>
                        <td>T04</td>
                        <td>Pakistan</td>
                        <td>O Level</td>
                        <td>Chemistry</td>
                        <td>7:00 PM</td>
                        <td>3</td>
                        <td>$250</td>
                        <td>2023-11-15</td>
                        <td>2024-04-15</td>
                        <td>Very Good</td>
                        <td>Prefers female tutor</td>
                        <td>Yes</td>
                        <td>Active</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
    </div>
    <div className="container-fluid p-4">
       

        <div className="table-responsive mt-4">
            <table className="table table-striped table-bordered text-center table-custom">
                <thead>
                    <tr>
                        <th scope="col">Subject</th>
                        <th scope="col">Assign tutor Demo</th>
                        <th scope="col">Tutor 1</th>
                        <th scope="col">Tutor 2</th>
                        <th scope="col">Tutor 3</th>
                        <th scope="col">Status</th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Chemistry</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td>Biology</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <td>Physics</td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
    </>
  )
}
