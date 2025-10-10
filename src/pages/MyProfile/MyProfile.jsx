// src/pages/MyProfile.jsx
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProfile } from '../../redux/profileSlice';
import { ToastContainer, toast } from 'react-toastify';
import Placeholder from 'react-bootstrap/Placeholder';

function MyProfile() {  
  const [activeTab, setActiveTab] = useState('basic');
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.profile);

  // 🔁 Fetch profile when token available
useEffect(() => {
  const token = localStorage.getItem('token');
  if (token) {
    dispatch(fetchProfile(token));
  } else {
    toast.error('Token missing! Please log in again.');
  }
}, [dispatch]);


  // ❌ Handle API error toast
  useEffect(() => {
    if (error) toast.error(error.message || 'Failed to load profile');
  }, [error]);

  // 🧱 Placeholder UI (loading or error)
  const PlaceholderLoader = () => (
    <div className="p-4 bg-white rounded-3 shadow-sm">
      <Placeholder as="h2" animation="glow">
        <Placeholder xs={5} />
      </Placeholder>
      <div className="row g-3 mt-3">
        {[...Array(8)].map((_, i) => (
          <div className="col-md-6" key={i}>
            <Placeholder as="p" animation="glow">
              <Placeholder xs={12} />
            </Placeholder>
            <Placeholder as="p" animation="glow">
              <Placeholder xs={10} />
            </Placeholder>
          </div>
        ))}
      </div>
    </div>
  );

  // 🧩 Tabs Content (unchanged but values connected with API)
  const renderTabContent = () => {
    if (loading || error) return <PlaceholderLoader />;

    const profile = data || {};

    switch (activeTab) {
      case 'basic':
        return (
          <section className="p-4 rounded-3 bg-white shadow-sm">
            <h2 className="fs-5 mb-4">Basic Information</h2>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Organization Name <span className="text-danger">*</span></label>
                <input type="text" className="form-control" placeholder="Raihan Computer"
                  value={profile.organizationName || ''} readOnly />
              </div>
              <div className="col-md-6">
                <label className="form-label">Language</label>
                <select className="form-select" disabled>
                  <option>{profile.language || 'English'}</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Email <span className="text-danger">*</span></label>
                <input type="email" className="form-control" placeholder="organization@gmail.com"
                  value={profile.email || ''} readOnly />
              </div>
              <div className="col-md-6">
                <label className="form-label">Time Zone</label>
                <select className="form-select" disabled>
                  <option>{profile.timezone || 'Asia/Dhaka'}</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Phone <span className="text-danger">*</span></label>
                <input type="tel" className="form-control" placeholder="12345678910"
                  value={profile.phone || ''} readOnly />
              </div>
              <div className="col-md-6">
                <label className="form-label">Password <span className="text-danger">*</span></label>
                <input type="password" className="form-control" value="********" readOnly />
              </div>
              <div className="col-md-12">
                <label className="form-label">About Yourself</label>
                <textarea className="form-control" rows="3" placeholder="eam or a global workforce."
                  value={profile.about || ''} readOnly></textarea>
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
                    <p className="text-muted small">Profile Image (200x200)</p>
                    <div className="d-flex flex-column justify-content-center align-items-center border border-dashed rounded-3 p-5">
                      {profile.profileImage ? (
                        <img src={profile.profileImage} alt="Profile" width="100" className="rounded-circle" />
                      ) : (
                        <i className="bi bi-person-circle" style={{ fontSize: '3rem', color: '#999' }}></i>
                      )}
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
                      {profile.coverImage ? (
                        <img src={profile.coverImage} alt="Cover" width="150" className="rounded" />
                      ) : (
                        <i className="bi bi-image" style={{ fontSize: '3rem', color: '#999' }}></i>
                      )}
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
                <input type="text" className="form-control"
                  placeholder="Bangladesh University" value={profile.institute || ''} readOnly />
              </div>
              <div className="col-md-6">
                <label className="form-label">Department</label>
                <input type="text" className="form-control"
                  placeholder="CSE" value={profile.department || ''} readOnly />
              </div>
              <div className="col-md-6">
                <label className="form-label">Degree</label>
                <input type="text" className="form-control"
                  placeholder="BSC" value={profile.degree || ''} readOnly />
              </div>
              <div className="col-md-6">
                <label className="form-label">CGPA</label>
                <input type="text" className="form-control"
                  placeholder="3.50" value={profile.cgpa || ''} readOnly />
              </div>
              <div className="col-md-6">
                <label className="form-label">Duration(Years)</label>
                <input type="text" className="form-control"
                  placeholder="4" value={profile.duration || ''} readOnly />
              </div>
              <div className="col-md-6">
                <label className="form-label">Passing Year</label>
                <input type="text" className="form-control"
                  placeholder="2023" value={profile.passingYear || ''} readOnly />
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
                <input type="text" className="form-control"
                  placeholder="Codexshapper" value={profile.company || ''} readOnly />
              </div>
              <div className="col-md-6">
                <label className="form-label">Designation</label>
                <input type="text" className="form-control"
                  placeholder="Product Designer" value={profile.designation || ''} readOnly />
              </div>
              <div className="col-md-6">
                <label className="form-label">Start Date</label>
                <input type="text" className="form-control"
                  value={profile.startDate || ''} readOnly />
              </div>
              <div className="col-md-6">
                <label className="form-label">End Date</label>
                <input type="text" className="form-control"
                  value={profile.endDate || ''} readOnly />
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
                <input type="text" className="form-control"
                  placeholder="Figma" value={profile.prevSkill || ''} readOnly />
              </div>
              <div className="col-md-12">
                <label className="form-label">Enter Your Skill</label>
                <input type="text" className="form-control"
                  value={profile.skill || ''} readOnly />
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
                <select className="form-select" disabled>
                  <option>{profile.country || 'Canada'}</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">State</label>
                <select className="form-select" disabled>
                  <option>{profile.state || 'Select State'}</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">City</label>
                <select className="form-select" disabled>
                  <option>{profile.city || 'Select City'}</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label">Address</label>
                <input type="text" className="form-control"
                  placeholder="kaderabad housing, Mohammadpur, Dhaka."
                  value={profile.address || ''} readOnly />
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
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="row mb-4">
        <div className="col">
          <ul className="nav nav-pills bg-light p-1 rounded-3">
            {['basic', 'images', 'education', 'experience', 'topSkill', 'extra'].map((tab) => (
              <li className="nav-item flex-grow-1" key={tab}>
                <a
                  href="#"
                  className={`nav-link d-flex align-items-center justify-content-center ${
                    activeTab === tab ? 'active' : ''
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab === 'basic' && <><i className="bi bi-person-circle me-2"></i>Basic</>}
                  {tab === 'images' && <><i className="bi bi-image me-2"></i>Images</>}
                  {tab === 'education' && <><i className="bi bi-mortarboard me-2"></i>Education</>}
                  {tab === 'experience' && <><i className="bi bi-briefcase me-2"></i>Experience</>}
                  {tab === 'topSkill' && <><i className="bi bi-star-fill me-2"></i>Top Skill</>}
                  {tab === 'extra' && <><i className="bi bi-lightbulb-fill me-2"></i>Extra</>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="tab-content p-4 rounded-3 bg-white">{renderTabContent()}</div>

      <div className="d-flex justify-content-end mt-4">
        <button type="button" className="btn btn-theme text-white me-2">Previous</button>
        <button type="button" className="btn btn-theme text-white">Save & Continue</button>
      </div>
    </div>
  );
}

export default MyProfile;
