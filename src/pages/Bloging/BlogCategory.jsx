import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const BlogCategory = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const navigate = useNavigate();

  const categories = [
    { id: 1, name: "Our successfully story", totalBlog: 0 },
    { id: 2, name: "Uu", totalBlog: 0 },
    { id: 3, name: "Gg", totalBlog: 0 },
    { id: 4, name: "Web Development", totalBlog: 0 },
    { id: 5, name: "Health and Wellness", totalBlog: 0 },
    { id: 6, name: "Career Tips and Guidance", totalBlog: 0 },
  ];

  // delete confirm handler
  const handleDeleteClick = (category) => {
    setSelectedCategory(category);
    setShowModal(true);
  };

  const confirmDelete = () => {
    if (selectedCategory) {
      console.log("Deleting category:", selectedCategory.id);
      // yahan API call karke delete karna hoga
    }
    setShowModal(false);
  };

  const handleEditClick = (id) => {
    navigate(`/blogging/edit/${id}`);
  };

  const handleViewClick = (id) => {
    navigate(`/blogging/view/${id}`);
  };

  return (
    <div className="container-fluid p-4">
      {/* Header Section */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3>Blog Category</h3>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="#">Dashboard</a>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Category
              </li>
            </ol>
          </nav>
        </div>
        <div>
          <button className="btn btn-theme me-2">View Blog</button>
          <NavLink to="/blogging/add-new-blog" className="btn btn-theme">
            <i className="bi bi-plus"></i> Add new
          </NavLink>
        </div>
      </div>

      {/* Toggler/Tab Buttons */}
      <ul className="nav nav-pills mb-3">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "all" ? "active" : ""}`}
            onClick={() => setActiveTab("all")}
          >
            All <span className="badge bg-danger rounded-pill px-2">14</span>
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${
              activeTab === "published" ? "active" : ""
            }`}
            onClick={() => setActiveTab("published")}
          >
            Published{" "}
            <span className="badge bg-success rounded-pill mx-2 px-2">14</span>
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "trash" ? "active" : ""}`}
            onClick={() => setActiveTab("trash")}
          >
            Trash{" "}
            <span className="badge bg-secondary rounded-pill px-2">0</span>
          </button>
        </li>
      </ul>

      {/* Table */}
      <div className="table-responsive">
        <table className="table table-striped">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col" className='text-center'>Total Blog</th>
              <th scope="col" className='text-center'>Action</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.id}>
                <td>{category.name}</td>
                <td className='text-center'>{category.totalBlog}</td>
                <td className='d-flex justify-content-center'>
                  <button
                    className="btn btn-sm btn-light me-1"
                    onClick={() => handleEditClick(category.id)}
                  >
                    <i className="bi bi-pencil-square"></i>
                  </button>
                  <button
                    className="btn btn-sm btn-light me-1"
                    onClick={() => handleViewClick(category.id)}
                  >
                    <i className="bi bi-eye"></i>
                  </button>
                  <button
                    className="btn btn-sm btn-light"
                    onClick={() => handleDeleteClick(category)}
                  >
                    <i className="bi bi-trash3"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Delete Modal */}
      {showModal && (
        <div className="modal fade show d-block" tabIndex="-1" role="dialog">
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Delete</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>
                  Are you sure you want to delete{" "}
                  <strong>{selectedCategory?.name}</strong>?
                </p>
              </div>
              <div className="modal-footer">
                <button 
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={confirmDelete}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* backdrop */}
      {showModal && (
        <div
          className="modal-backdrop fade show"
          onClick={() => setShowModal(false)}
        ></div>
      )}
    </div>
  );
};
export default BlogCategory;
