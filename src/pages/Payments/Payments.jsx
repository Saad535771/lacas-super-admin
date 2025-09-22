import React, { useState } from 'react';

const Payments = () => {
    const [studentId, setStudentId] = useState('');
    const [tutorId, setTutorId] = useState('');
    const [paymentsData, setPaymentsData] = useState([
        {
            studentId: 'S101',
            teacherId: 'T201',
            discount: '10%',
            price: '$50',
            subjects: 'Math, Physics',
            startDate: '2023-01-01',
            endDate: '2023-03-31',
            paymentMethod: 'Credit Card',
            demo: 'Yes',
            saleStatus: 'Completed',
        },
        {
            studentId: 'S102',
            teacherId: 'T202',
            discount: '0%',
            price: '$75',
            subjects: 'Chemistry',
            startDate: '2023-02-15',
            endDate: '2023-05-15',
            paymentMethod: 'PayPal',
            demo: 'No',
            saleStatus: 'Pending',
        },
        // Add more data as needed
    ]);

    return (
        <div className="container-fluid p-4 bg-light">
            {/* Top Stat Boxes */}
            <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
                <div className="p-3 btn-theme text-white rounded shadow text-center fw-bold">Total sale of day of all agents</div>
                <div className="p-3 btn-theme text-white rounded shadow text-center fw-bold">Total courses sale</div>
                <div className="p-3 btn-theme text-white rounded shadow text-center fw-bold">Total Bundle sale</div>
                <div className="p-3 btn-theme text-white rounded shadow text-center fw-bold">Total sale of month of all agents</div>
                <div className="p-3 btn-theme text-white rounded shadow text-center fw-bold">Total platform fee</div>
                <div className="p-3 btn-theme text-white rounded shadow text-center fw-bold">Total enrolments</div>
                <div className="p-3 btn-theme text-white rounded shadow text-center fw-bold">Total Tutors</div>
            </div>

            <hr className="my-4" />

            {/* Search and Filters */}
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
                <div className="mb-2 mb-md-0">
                    <label htmlFor="studentId" className="form-label">Student ID</label>
                    <input
                        type="text"
                        className="form-control"
                        id="studentId"
                        placeholder="Enter Student ID"
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                    />
                </div>
                <div>
                    <label htmlFor="tutorId" className="form-label">Tutor ID</label>
                    <input
                        type="text"
                        className="form-control"
                        id="tutorId"
                        placeholder="Enter Tutor ID"
                        value={tutorId}
                        onChange={(e) => setTutorId(e.target.value)}
                    />
                </div>
            </div>

            {/* Payments Table */}
            <div className="table-responsive">
                <table className="table table-bordered table-striped table-hover">
                    <thead className="table table-responsive">
                        <tr>
                            <th scope="col">Student ID</th>
                            <th scope="col">Teacher ID</th>
                            <th scope="col">Discount</th>
                            <th scope="col">Price</th>
                            <th scope="col">Subjects</th>
                            <th scope="col">Start date</th>
                            <th scope="col">End date</th>
                            <th scope="col">Payment method</th>
                            <th scope="col">Demo</th>
                            <th scope="col">Sale status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {paymentsData.map((payment, index) => (
                            <tr key={index}>
                                <td>{payment.studentId}</td>
                                <td>{payment.teacherId}</td>
                                <td>{payment.discount}</td>
                                <td>{payment.price}</td>
                                <td>{payment.subjects}</td>
                                <td>{payment.startDate}</td>
                                <td>{payment.endDate}</td>
                                <td>{payment.paymentMethod}</td>
                                <td>{payment.demo}</td>
                                <td>
                                  <span className='btn-theme badge'>{payment.saleStatus} </span>

                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Payments;