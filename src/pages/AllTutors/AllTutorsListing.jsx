import React, { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import LoadingBar from "react-top-loading-bar";
import moment from "moment";
import {
  fetchPendingTutors,
  approveTutor,
  rejectTutor,
} from "../../redux/pendingTutorsSlice";

export default function AllTutorsListing() {
  const dispatch = useDispatch();
  const { tutors, loading, error } = useSelector((state) => state.pendingTutors);
  const loadingBarRef = useRef(null);

  useEffect(() => {
    loadingBarRef.current?.continuousStart();
    dispatch(fetchPendingTutors()).finally(() => {
      loadingBarRef.current?.complete();
    });
  }, [dispatch]);

  const handleApprove = (id) => {
    loadingBarRef.current?.continuousStart();
    dispatch(approveTutor(id)).finally(() => loadingBarRef.current?.complete());
  };

  const handleReject = (id) => {
    loadingBarRef.current?.continuousStart();
    dispatch(rejectTutor(id)).finally(() => loadingBarRef.current?.complete());
  };

  return (
    <div className="bg-light min-vh-100 p-4">
      {/* Top Loading Bar */}
      <LoadingBar color="#0b48a4ff" ref={loadingBarRef} height={3} />

      {/* Header Section */}
      <div className="d-flex justify-content-between align-items-center bg-white p-4 rounded-3 shadow-sm mb-4">
        <div>
          <h1 className="fs-4 fw-semibold text-dark mb-1">Teachers / Tutors List</h1>
          <div className="d-flex align-items-center small text-muted">
            <NavLink className="text-decoration-none text-muted" to="/">
              Dashboard
            </NavLink>
            <span className="mx-2 text-secondary">»</span>
            <span>All Tutors</span>
          </div>
        </div>

        {/* Add New Button */}
        <NavLink
          to="/all-tutors/add-new-tutors"
          className="btn btn-theme px-3 py-2 fw-semibold rounded-3 shadow-sm"
        >
          + Add New Tutor
        </NavLink>
      </div>

      {/* Table Card */}
      <div className="card border-0 shadow-sm rounded-3">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Profile</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Created Date</th>
                  <th className="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {/* ✅ Placeholder Skeletons when loading */}
                {loading &&
                  [...Array(5)].map((_, i) => (
                    <tr key={i}>
                      <td>
                        <div className="placeholder rounded-circle" style={{ width: "45px", height: "45px" }}></div>
                      </td>
                      <td><span className="placeholder col-6"></span></td>
                      <td><span className="placeholder col-7"></span></td>
                      <td><span className="placeholder col-5"></span></td>
                      <td><span className="placeholder col-4"></span></td>
                      <td><span className="placeholder col-4"></span></td>
                      <td><span className="placeholder col-6"></span></td>
                      <td><span className="placeholder col-5"></span></td>
                    </tr>
                  ))}

                {/* ✅ Error Handling */}
                {error && !loading && (
                  <tr>
                    <td colSpan="8" className="text-center text-danger py-4">
                      {typeof error === "object"
                        ? error.message || "Something went wrong"
                        : error}
                    </td>
                  </tr>
                )}

                {/* ✅ No Data Handling */}
                {!loading && !error && tutors.length === 0 && (
                  <tr>
                    <td colSpan="8" className="text-center py-4 text-muted">
                      No pending tutors found
                    </td>
                  </tr>
                )}

                {/* ✅ Actual Data Rendering */}
                {!loading &&
                  tutors.map((tutor) => (
                    <tr key={tutor._id}>
                      <td>
                        <img
                          src={
                            tutor.image ||
                            "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                          }
                          alt={tutor.firstName}
                          className="rounded-circle border"
                          style={{
                            width: "45px",
                            height: "45px",
                            objectFit: "cover",
                          }}
                        />
                      </td>
                      <td className="fw-semibold">
                        {tutor.firstName} {tutor.lastName}
                      </td>
                      <td>{tutor.email}</td>
                      <td>{tutor.phoneNumber || "N/A"}</td>
                      <td>{tutor.role}</td>
                      <td>  
                        <span
                          className={`badge ${
                            tutor.status === "PENDING_APPROVAL"
                              ? "bg-warning text-dark"
                              : "bg-success"
                          }`}
                        >
                          {tutor.status}
                        </span>
                      </td>
                      <td>{moment(tutor.createdAt).format("DD MMM, YYYY")}</td>
                      <td className="text-center">
                        <button
                          className="badge btn-theme  btn-sm me-2 px-3 py-2 rounded-pill"
                          onClick={() => handleApprove(tutor.id)}
                        >
                          Approved
                        </button>
                        <button
                          className="btn btn-danger btn-sm me-2 px-3  rounded-pill"
                          onClick={() => handleReject(tutor.id)}
                        >
                          Reject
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
