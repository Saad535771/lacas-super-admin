import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import axios from "axios";
import { Placeholder } from "react-bootstrap";

export default function ContactWithUs() {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");

  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 10;

  const fetchContacts = async (pageNumber = 1) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${API_BASE_URL}contact-us?page=${pageNumber}&limit=${limit}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // ✅ Correct data extraction based on your API response
      if (response.data.Items && Array.isArray(response.data.Items)) {
        setContacts(response.data.Items);
        setTotal(response.data.total || 0);
      } else {
        setContacts([]);
      }
    } catch (error) {
      console.error("Error fetching contacts:", error);
      setContacts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts(page);
  }, [page]);

  const totalPages = Math.ceil(total / limit);

  const handleNext = () => {
    if (page < totalPages) setPage(page + 1);
  };

  const handlePrev = () => {
    if (page > 1) setPage(page - 1);
  };

  return (
    <div className="bg-light min-vh-100 p-4">
      {/* Header Section */}
      <div className="d-flex justify-content-between align-items-center bg-white p-4 rounded-3 shadow-sm mb-4">
        <div>
          <h1 className="fs-4 fw-semibold text-dark">People Contact With Us</h1>
          <div className="d-flex align-items-center small text-muted mt-1">
            <NavLink className="text-decoration-none text-muted" to="/">
              Dashboard
            </NavLink>
            <span className="mx-2 text-secondary">»</span>
            <span>Contact With Us</span>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="card border-0 shadow-sm rounded-3">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table mb-0 align-middle">
              <thead className="bg-light">
                <tr>
                  <th>Sr#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Message</th>
                  <th>Created Date</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  Array.from({ length: 5 }).map((_, index) => (
                    <tr key={index}>
                      <td>
                        <Placeholder as="div" animation="glow">
                          <Placeholder xs={6} />
                        </Placeholder>
                      </td>
                      <td>
                        <Placeholder as="div" animation="glow">
                          <Placeholder xs={8} />
                        </Placeholder>
                      </td>
                      <td>
                        <Placeholder as="div" animation="glow">
                          <Placeholder xs={7} />
                        </Placeholder>
                      </td>
                      <td>
                        <Placeholder as="div" animation="glow">
                          <Placeholder xs={10} />
                        </Placeholder>
                      </td>
                      <td>
                        <Placeholder as="div" animation="glow">
                          <Placeholder xs={5} />
                        </Placeholder>
                      </td>
                    </tr>
                  ))
                ) : contacts.length > 0 ? (
                  contacts.map((item, index) => (
                    <tr key={item._id}>
                      <td>{(page - 1) * limit + index + 1}</td>
                      <td>{item.name}</td>
                      <td>{item.email}</td>
                      <td>{item.message}</td>
                      <td>
                        {new Date(item.createdAt).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-4 text-muted">
                      No data available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Pagination */}
      <div className="d-flex justify-content-center align-items-center mt-3 gap-2">
        <button
          className="btn btn-outline-primary btn-sm"
          disabled={page === 1}
          onClick={handlePrev}
        >
          Previous
        </button>
        <span className="fw-semibold">
          Page {page} of {totalPages || 1}
        </span>
        <button
          className="btn btn-outline-primary btn-sm"
          disabled={page === totalPages}
          onClick={handleNext}
        >
          Next
        </button>
      </div>
    </div>
  );
}
