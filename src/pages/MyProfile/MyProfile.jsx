// MyProfile.jsx
import React, { useState } from 'react';

function MyProfile() {
  const [activeTab, setActiveTab] = useState('basic');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'basic':
        return (
          <section className="p-4 rounded-3 bg-white shadow-sm">
            <h2 className="fs-5 mb-4">Basic Information</h2>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Organization Name <span className="text-danger">*</span></label>
                <input type="text" className="form-control" placeholder="Raihan Computer" />
              </div>
              <div className="col-md-6">
                <label className="form-label">Language</label>
                <select className="form-select">
                  <option>English</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Email <span className="text-danger">*</span></label>
                <input type="email" className="form-control" placeholder="organization@gmail.com" />
              </div>
              <div className="col-md-6">
                <label className="form-label">Time Zone</label>
                <select className="form-select">
                  <option>Asia/Dhaka</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Phone <span className="text-danger">*</span></label>
                <input type="tel" className="form-control" placeholder="12345678910" />
              </div>
              <div className="col-md-6">
                <label className="form-label">Password <span className="text-danger">*</span></label>
                <input type="password" className="form-control" />
              </div>
              <div className="col-md-12">
                <label className="form-label">About Yourself</label>
                <textarea className="form-control" rows="3" placeholder="eam or a global workforce."></textarea>
              </div>
            </div>
          </section>
        );
      case 'images':
        return (
          <section className="p-4 rounded-3 bg-white shadow-sm">
            <h2 className="fs-5 mb-4">Images</h2>
            <div className="row g-3">
              <div className="col-md-6">
                <div className="card h-100">
                  <div className="card-body text-center p-4">
                    <h5 className="card-title">Profile Image</h5>
                    <p className="text-muted small">Profile Image(200x200)</p>
                    <div className="d-flex flex-column justify-content-center align-items-center border border-dashed rounded-3 p-5">
                      <i className="bi bi-person-circle" style={{ fontSize: '3rem', color: '#999' }}></i>
                      <input className="form-control mt-2" type="file" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="card h-100">
                  <div className="card-body text-center p-4">
                    <h5 className="card-title">Cover Image</h5>
                    <p className="text-muted small">Cover Image</p>
                    <div className="d-flex flex-column justify-content-center align-items-center border border-dashed rounded-3 p-5">
                      <i className="bi bi-image" style={{ fontSize: '3rem', color: '#999' }}></i>
                      <input className="form-control mt-2" type="file" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      case 'education':
        return (
          <section className="p-4 rounded-3 bg-white shadow-sm">
            <h2 className="fs-5 mb-4">Educational Qualification</h2>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Institute Name</label>
                <input type="text" className="form-control" placeholder="Bangladesh University" />
              </div>
              <div className="col-md-6">
                <label className="form-label">Department</label>
                <input type="text" className="form-control" placeholder="CSE" />
              </div>
              <div className="col-md-6">
                <label className="form-label">Degree</label>
                <input type="text" className="form-control" placeholder="BSC" />
              </div>
              <div className="col-md-6">
                <label className="form-label">CGPA</label>
                <input type="text" className="form-control" placeholder="3.50" />
              </div>
              <div className="col-md-6">
                <label className="form-label">Duration(Years)</label>
                <input type="text" className="form-control" placeholder="4" />
              </div>
              <div className="col-md-6">
                <label className="form-label">Passing Year</label>
                <input type="text" className="form-control" placeholder="2023" />
              </div>
            </div>
          </section>
        );
      case 'experience':
        return (
          <section className="p-4 rounded-3 bg-white shadow-sm">
            <h2 className="fs-5 mb-4">Previous Experience</h2>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Company Name</label>
                <input type="text" className="form-control" placeholder="Codexshapper" />
              </div>
              <div className="col-md-6">
                <label className="form-label">Designation</label>
                <input type="text" className="form-control" placeholder="Product Designer" />
              </div>
              <div className="col-md-6">
                <label className="form-label">Start Date</label>
                <input type="date" className="form-control" />
              </div>
              <div className="col-md-6">
                <label className="form-label">End Date</label>
                <input type="date" className="form-control" />
              </div>
              <div className="col-md-12">
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="toPresent" />
                  <label className="form-check-label" htmlFor="toPresent">To Present</label>
                </div>
              </div>
            </div>
          </section>
        );
      case 'topSkill':
        return (
          <section className="p-4 rounded-3 bg-white shadow-sm">
            <h2 className="fs-5 mb-4">Top Skill</h2>
            <div className="row g-3">
              <div className="col-md-12">
                <label className="form-label">Enter your Previous skill.</label>
                <input type="text" className="form-control" placeholder="Figma" />
              </div>
              <div className="col-md-12">
                <label className="form-label">Enter Your Skill</label>
                <input type="text" className="form-control" />
                <div className="form-text text-muted">Please press [Enter] after writing your skill keyword.</div>
              </div>
            </div>
          </section>
        );
      case 'extra':
        return (
          <section className="p-4 rounded-3 bg-white shadow-sm">
            <h2 className="fs-5 mb-4">Extra Information</h2>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Country</label>
                <select className="form-select">
                  <option>Canada</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">State</label>
                <select className="form-select">
                  <option>Select State</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">City</label>
                <select className="form-select">
                  <option>Select City</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Address</label>
                <input type="text" className="form-control" placeholder="kaderabad housing, Mohammadpur, Dhaka." />
              </div>
            </div>
          </section>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container my-5 bg-white p-4 rounded-3 shadow">
      <div className="row mb-4">
        <div className="col">
          <ul className="nav nav-pills bg-light p-1 rounded-3">
            <li className="nav-item flex-grow-1">
              <a className={`nav-link d-flex align-items-center justify-content-center ${activeTab === 'basic' ? 'active' : ''}`} href="#" onClick={() => setActiveTab('basic')}>
                <i className="bi bi-person-circle me-2"></i>Basic
              </a>
            </li>
            <li className="nav-item  flex-grow-1">
              <a className={`nav-link d-flex align-items-center justify-content-center ${activeTab === 'images' ? 'active' : ''}`} href="#" onClick={() => setActiveTab('images')}>
                <i className="bi bi-image me-2"></i>Images
              </a>
            </li>
            <li className="nav-item flex-grow-1">
              <a className={`nav-link d-flex align-items-center justify-content-center ${activeTab === 'education' ? 'active' : ''}`} href="#" onClick={() => setActiveTab('education')}>
                <i className="bi bi-mortarboard me-2"></i>Education
              </a>
            </li>
            <li className="nav-item flex-grow-1">
              <a className={`nav-link d-flex align-items-center justify-content-center ${activeTab === 'experience' ? 'active' : ''}`} href="#" onClick={() => setActiveTab('experience')}>
                <i className="bi bi-briefcase me-2"></i>Experience
              </a>
            </li>
            <li className="nav-item flex-grow-1">
              <a className={`nav-link d-flex align-items-center justify-content-center ${activeTab === 'topSkill' ? 'active' : ''}`} href="#" onClick={() => setActiveTab('topSkill')}>
                <i className="bi bi-star-fill me-2"></i>Top Skill
              </a>
            </li>
            <li className="nav-item flex-grow-1">
              <a className={`nav-link d-flex align-items-center justify-content-center ${activeTab === 'extra' ? 'active' : ''}`} href="#" onClick={() => setActiveTab('extra')}>
                <i className="bi bi-lightbulb-fill me-2"></i>Extra
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="tab-content p-4 rounded-3 bg-white">
        {renderTabContent()}
      </div>
      <div className="d-flex justify-content-end mt-4">
        <button type="button" className="btn btn-theme text-white me-2">Previous</button>
        <button type="button" className="btn btn-theme text-white">Save & Continue</button>
      </div>
    </div>
  );
}

export default MyProfile;