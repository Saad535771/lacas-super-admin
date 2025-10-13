import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProfile } from '../../redux/profileSlice';
import { ToastContainer, toast } from 'react-toastify';
import Placeholder from 'react-bootstrap/Placeholder';

function MyProfile() {
  const [activeTab, setActiveTab] = useState('basic');
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.profile);

  // 🔁 Fetch profile
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      dispatch(fetchProfile(token));
    } else {
      toast.error('Token missing! Please log in again.');
    }
  }, [dispatch]);

  // ❌ Handle errors
  useEffect(() => {
    if (error) toast.error(error.message || 'Failed to load profile');
  }, [error]);

  // 🧱 Loader Placeholder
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

  // ✅ Extract profile safely
  const profile = data?.user || {};

  const renderTabContent = () => {
    if (loading || error) return <PlaceholderLoader />;

    switch (activeTab) {
      // 🌐 BASIC TAB
      case 'basic':
        return (
          <section className="p-4 rounded-3 bg-white shadow-sm">
            <h2 className="fs-5 mb-4">Basic Information</h2>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">First Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={profile.firstName || ''}
                  readOnly
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Last Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={profile.lastName || ''}
                  readOnly
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={profile.email || ''}
                  readOnly
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Phone Number</label>
                <input
                  type="text"
                  className="form-control"
                  value={profile.phoneNumber || ''}
                  readOnly
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Role</label>
                <input
                  type="text"
                  className="form-control"
                  value={profile.role || ''}
                  readOnly
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Status</label>
                <input
                  type="text"
                  className="form-control"
                  value={profile.status || ''}
                  readOnly
                />
              </div>

              <div className="col-md-12">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  value="********"
                  readOnly
                />
              </div>
            </div>
          </section>
        );

      // 🖼️ IMAGES TAB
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
                        <img
                          src={profile.profileImage}
                          alt="Profile"
                          width="100"
                          className="rounded-circle"
                        />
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
                        <img
                          src={profile.coverImage}
                          alt="Cover"
                          width="150"
                          className="rounded"
                        />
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

      // 🎓 EDUCATION TAB
      case 'education':
        return (
          <section className="p-4 rounded-3 bg-white shadow-sm">
            <h2 className="fs-5 mb-4">Educational Qualification</h2>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Qualifications</label>
                <input
                  type="text"
                  className="form-control"
                  value={profile.qualifications?.join(', ') || 'N/A'}
                  readOnly
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Subjects</label>
                <input
                  type="text"
                  className="form-control"
                  value={profile.subjects?.join(', ') || 'N/A'}
                  readOnly
                />
              </div>
            </div>
          </section>
        );

      // 🧰 EXPERIENCE TAB
      case 'experience':
        return (
          <section className="p-4 rounded-3 bg-white shadow-sm">
            <h2 className="fs-5 mb-4">Experience</h2>
            <p>No experience data available yet.</p>
          </section>
        );

      // 💡 EXTRA INFO TAB
      case 'extra':
        return (
          <section className="p-4 rounded-3 bg-white shadow-sm">
            <h2 className="fs-5 mb-4">Extra Information</h2>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">User ID</label>
                <input
                  type="text"
                  className="form-control"
                  value={profile._id || ''}
                  readOnly
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Created At</label>
                <input
                  type="text"
                  className="form-control"
                  value={new Date(profile.createdAt).toLocaleString() || ''}
                  readOnly
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Updated At</label>
                <input
                  type="text"
                  className="form-control"
                  value={new Date(profile.updatedAt).toLocaleString() || ''}
                  readOnly
                />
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
            {['basic', 'images', 'education', 'experience', 'extra'].map((tab) => (
              <li className="nav-item flex-grow-1" key={tab}>
                <a
                  href="#"
                  className={`nav-link d-flex align-items-center justify-content-center ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab === 'basic' && <><i className="bi bi-person-circle me-2"></i>Basic</>}
                  {tab === 'images' && <><i className="bi bi-image me-2"></i>Images</>}
                  {tab === 'education' && <><i className="bi bi-mortarboard me-2"></i>Education</>}
                  {tab === 'experience' && <><i className="bi bi-briefcase me-2"></i>Experience</>}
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
