import React from 'react';

function AdminSupport () {
    const teacherTickets = {
        new: 15,
        hold: 5,
        pending: 2,
        solved: 150,
    };
    const parentTickets = {
        new: 10,
        hold: 3,
        pending: 1,
        solved: 95,
    };
    const studentTickets = {
        new: 25,
        hold: 7,
        pending: 5,
        solved: 210,
    };
    const renderSupportTable = (title, tickets) => (
        <div className="card shadow-sm mb-4">
            <div className="card-header btn-theme text-white fw-bold">
                {title}
            </div>
            <div className="card-body p-0">
                <table className="table table-bordered mb-0">
                    <tbody>
                        <tr>
                            <td className="fw-bold">New</td>
                            <td>{tickets.new}</td>
                        </tr>
                        <tr>
                            <td className="fw-bold">Hold</td>
                            <td>{tickets.hold}</td>
                        </tr>
                        <tr>
                            <td className="fw-bold">Pending</td>
                            <td>{tickets.pending}</td>
                        </tr>
                        <tr>
                            <td className="fw-bold">Solved</td>
                            <td>{tickets.solved}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div className="card-footer bg-white border-0 text-center">
                <button className="btn btn-theme rounded-pill px-4">
                    {title}
                </button>
            </div>
        </div>
    );
    return (
        <div className="container-fluid p-4 bg-light">
            {/* Main Heading */}
            <div className="d-flex align-items-center mb-4">
                <h1 className="h4 fw-bold mb-0">Admin Support</h1>
            </div>
            <hr className="my-2" />
            <div className="row g-4 mt-3">
                <div className="col-12 col-md-6 col-lg-4">
                    {renderSupportTable('Teacher Support', teacherTickets)}
                </div>
                <div className="col-12 col-md-6 col-lg-4">
                    {renderSupportTable('Parent Support', parentTickets)}
                </div>
                <div className="col-12 col-md-12 col-lg-4">
                    {renderSupportTable('Student Support', studentTickets)}
                </div>
            </div>
        </div>
    );
};
export default AdminSupport;