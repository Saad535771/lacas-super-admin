import { useState } from "react";

// Main component to display the list of tutor tickets
export const TeacherSupport = () => {
    // Sample data for tickets and tutor details
    const [tickets, setTickets] = useState([
        { 
            id: 'TICKET-001', 
            tutorId: 'TUTOR-123', 
            subject: 'Login Issue', 
            date: '2023-10-27', 
            status: 'open',
            solvedDate: null, // This is for the "Solved date" column
            tutorDetails: {
                name: 'Muhammad Ali',
                rating: '4.8',
                totalEarnings: '$5,000',
                address: 'Lahore, Pakistan',
            }
        },
        { 
            id: 'TICKET-002', 
            tutorId: 'TUTOR-456', 
            subject: 'Course Content', 
            date: '2023-10-26', 
            status: 'solved',
            solvedDate: '2023-10-27',
            tutorDetails: {
                name: 'Aisha Khan',
                rating: '4.5',
                totalEarnings: '$3,200',
                address: 'Karachi, Pakistan',
            }
        },
        { 
            id: 'TICKET-003', 
            tutorId: 'TUTOR-789', 
            subject: 'Payment Issue', 
            date: '2023-10-25', 
            status: 'closed',
            solvedDate: '2023-10-25',
            tutorDetails: {
                name: 'Usman Ahmed',
                rating: '4.9',
                totalEarnings: '$7,100',
                address: 'Islamabad, Pakistan',
            }
        },
    ]);
    
    // State to hold the ticket that has been selected for replying
    const [selectedTicket, setSelectedTicket] = useState(null);

    // Function to handle the reply button click, setting the selected ticket
    const handleReplyClick = (ticket) => {
        setSelectedTicket(ticket);
    };

    if (selectedTicket) {
        return <TicketReply ticket={selectedTicket} setSelectedTicket={setSelectedTicket} />;
    }

    return (
        <div className="bg-light min-vh-100 p-4">
            {/* Header with Search */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="fs-4 fw-bold">Tutors Ticket List</h1>
                <div className="d-flex align-items-center">
                    <label htmlFor="tutorId" className="form-label mb-0 me-2">Tutor ID</label>
                    <input type="text" className="form-control" id="tutorId" />
                </div>
            </div>
            
            {/* Tickets Table */}
            <div className="card shadow-sm rounded-3 border-0">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-bordered mb-0">
                            <thead className="table">
                                <tr>
                                    <th scope="col">Ticket ID</th>
                                    <th scope="col">Tutor ID</th>
                                    <th scope="col">Subject</th>
                                    <th scope="col">Date</th>
                                    <th scope="col">Status</th>
                                    <th scope="col">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tickets.map(ticket => (
                                    <tr key={ticket.id}>
                                        <td>{ticket.id}</td>
                                        <td>{ticket.tutorId}</td>
                                        <td>{ticket.subject}</td>
                                        <td>{ticket.date}</td>
                                        <td>{ticket.status}</td>
                                        <td>
                                            <button 
                                                className="btn btn-sm btn-theme"
                                                onClick={() => handleReplyClick(ticket)}
                                            >
                                                Reply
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
};

// ---

// Component for the ticket reply page
export const TicketReply = ({ ticket, setSelectedTicket }) => {
    return (
        <div className="bg-light min-vh-100 p-4">
            {/* Back Button and Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="fs-4 fw-bold">Ticket Reply</h1>
                <button 
                    className="btn btn-theme text-decoration-none"
                    onClick={() => setSelectedTicket(null)}
                >
                    &larr; Back to Ticket List
                </button>
            </div>
            
            {/* Tutor Details Section */}
            <div className="card shadow-sm rounded-3 p-4 mb-4">
                <div className="row g-4 align-items-center">
                    {/* Placeholder for Tutor Image */}
                    <div className="col-12 col-md-3 d-flex align-items-center justify-content-center">
                        <div className="border border-info rounded-3 p-4 d-flex align-items-center justify-content-center" style={{ width: '150px', height: '150px' }}>
                            {/* This is a visual placeholder as in your design */}
                        </div>
                    </div>
                    
                    {/* Tutor Details Text */}
                    <div className="col-12 col-md-9">
                        <div className="row g-2">
                            <div className="col-12">
                                <p className="fw-bold mb-1">Tutor Name: <span className="fw-normal">{ticket.tutorDetails.name}</span></p>
                            </div>
                            <div className="col-12">
                                <p className="fw-bold mb-1">Tutor ID: <span className="fw-normal">{ticket.tutorId}</span></p>
                            </div>
                            <div className="col-12">
                                <p className="fw-bold mb-1">Subject: <span className="fw-normal">{ticket.subject}</span></p>
                            </div>
                            <div className="col-12">
                                <p className="fw-bold mb-1">Rating: <span className="fw-normal">{ticket.tutorDetails.rating}</span></p>
                            </div>
                            <div className="col-12">
                                <p className="fw-bold mb-1">Total earnings: <span className="fw-normal">{ticket.tutorDetails.totalEarnings}</span></p>
                            </div>
                            <div className="col-12">
                                <p className="fw-bold mb-1">Address: <span className="fw-normal">{ticket.tutorDetails.address}</span></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Ticket Information Table */}
            <div className="table-responsive mb-4">
                <table className="table table-bordered table-striped mb-0">
                    <thead className="table table-responsive">
                        <tr>
                            <th>Ticket ID</th>
                            <th>Subject</th>
                            <th>Issue date</th>
                            <th>Solved date</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>{ticket.id}</td>
                            <td>{ticket.subject}</td>
                            <td>{ticket.date}</td>
                            <td>{ticket.solvedDate || '-'}</td>
                            <td>{ticket.status}</td>
                            <td>
                                <button className="btn btn-sm btn-success text-white">Solve</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {/* Message Box */}
            <div className="card shadow-sm rounded-3 p-4">
                <h5 className="mb-3">Send a message</h5>
                <textarea 
                    className="form-control mb-3" 
                    rows="4" 
                    placeholder="Type your message here..."
                ></textarea>
                <div className="d-flex justify-content-end">
                    <button className="btn btn-theme">Send</button>
                </div>
            </div>
        </div>
    );
};