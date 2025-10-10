import React from 'react';
import AdminImg from '../assets/LogoBlue.png';
import {NavLink} from 'react-router-dom';
import {LineChart,Line,CartesianGrid,XAxis, YAxis,Tooltip,ResponsiveContainer} from 'recharts';
import { useSelector } from "react-redux";
export default function Dashboard() {
    const { user } = useSelector((state) => state.auth) || {};
  const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 500 },
  { name: 'Apr', value: 200 },
];
  return (
    <>
     <div className="container  p-4">
        <div className="row stat-card mb-4">
            <div className="col-md-5  d-flex flex-column align-items-center justify-content-center p-3">
                <div className=" rounded d-flex flex-column align-items-center justify-content-center" >
                    <div className="row justify-content-center">
            <div className="col-md-12 stat-card shadow-none">
                    <img src={AdminImg} className="card-img-top img-fluid rounded-circle border border-secondary w-25 " alt="Sample Image"/>
                    <div className="card-body">

                        <h3 className="card-title fw-bold badge rounded-pill my-2 btn-theme text-white">
                          {user?.role || "Admin"}
                        </h3>
                        <h2>{user?.firstName || "Admin First Name"} {user?.lastName||"Admin Last Name"}</h2>
                        <div>
                        <small className='text-muted'>
                          {user?.email || "admin@example.com"}
                        </small>
                        </div>
                        <div>
                        <small className='my-2 badge badge-pill bg-success text-white'>
                            {user?.status || "inactive"}
                        </small>
                        </div>
                        <p className="card-text">This is a description of the image. It explains what is shown in the picture.</p>
                        <NavLink to='/my-profile' className="btn btn-theme">Edit Profile</NavLink>
                </div>
            </div>
        </div>
                </div>
            </div>
            <div className="col-md-6 d-flex flex-column justify-content-center">
              <h3>Details</h3>
                <p className="fw-light">Oversight of platform operations, user management, and system configurations.Oversight of platform operations, user management, and system configurations.Oversight of platform operations, user management, and system configurations.Oversight of platform operations, user management, and system configurations.</p>
               
            </div>
        </div>

        <hr className="my-4"/>

        <div className="row text-center">
            <div className="col-md-3 mb-3">
                <div className="py-3">
                    <NavLink to='/media-team' className="fw-bold mb-0 btn-theme text-decoration-none py-3 rounded shadow">Total agents in social media</NavLink>
                </div>
            </div>
            <div className="col-md-3 mb-3">
                <div className='py-3'>
                   <NavLink to='/courses-uploads' className="fw-bold mb-0 btn-theme text-decoration-none py-3 rounded shadow">Total agents in Operation</NavLink>
                </div>
            </div>
            <div className="col-md-3 mb-3">
                <div className='py-3'>
                   <NavLink to='/marketing-team' className="fw-bold mb-0 btn-theme text-decoration-none py-3 rounded shadow">Total agents Digital Marketing</NavLink>
                </div>
            </div>
              <div className="col-md-3 mb-3">
                <div className='py-3'>
                   <NavLink to='/level-2-team' className="fw-bold mb-0 btn-theme text-decoration-none py-3 rounded shadow">Total agents in Level 2</NavLink>
                </div>
            </div>
        </div>

    </div>
    
    <div className="super-admin-dashboard">
      <main className="main-content-area">
        <div className="container-fluid">
          <div className="row g-4">

            {/* Dashboard Stats Cards */}
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="stat-card stat-card-1">
                <div className="card-icon">
            
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M12.5 15a.5.5 0 0 0 .5-.5V.858a.5.5 0 0 0-.5-.5h-10a.5.5 0 0 0-.5.5v13.642a.5.5 0 0 0 .5.5h10zm-10.5.858V.858a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 .5.5v14.142a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5z"/>
                  </svg>
                </div>
                <div className="card-content">
                  <div className="card-title">Total Users</div>
                  <div className="card-value">1,234</div>
                </div>
              </div>
            </div>
            
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="stat-card stat-card-2">
                <div className="card-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M8 3a.5.5 0 0 0-1 0v4.586L4.293 6.293a.5.5 0 1 0-.708.708l3.5 3.5a.5.5 0 0 0 .708 0l3.5-3.5a.5.5 0 1 0-.708-.708L8 7.586V3z"/>
                  </svg>
                </div>
                <div className="card-content">
                  <div className="card-title">Total Sales</div>
                  <div className="card-value">$5,678</div>
                </div>
              </div>
            </div>

            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="stat-card stat-card-3">
                <div className="card-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M12.5 15a.5.5 0 0 0 .5-.5V.858a.5.5 0 0 0-.5-.5h-10a.5.5 0 0 0-.5.5v13.642a.5.5 0 0 0 .5.5h10zm-10.5.858V.858a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 .5.5v14.142a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5z"/>
                  </svg>
                </div>
                <div className="card-content">
                  <div className="card-title">New Orders</div>
                  <div className="card-value">150</div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="stat-card stat-card-4">
                <div className="card-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0-1a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
                  </svg>
                </div>
                <div className="card-content">
                  <div className="card-title">Active Sessions</div>
                  <div className="card-value">55</div>
                </div>
              </div>
            </div>
            {/* Main Content Sections */}
            <div className="col-12">
              <div className="main-chart-card">
                <h2>Sales Analytics</h2>
                <p>Here you can check progress your students tutors</p>
                {/* Placeholder for Chart */}
                <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="value" stroke="#8884d8" />
      </LineChart>
    </ResponsiveContainer>
              </div>
            </div>
            <div className="col-lg-6 col-12">
              <div className="recent-activity-card">
                <h2>Recent Activity</h2>
                <div className="activity-item">
                  <span className="activity-type">Login</span>
                  <span className="activity-description">User 'John Doe' logged in.</span>
                  <span className="activity-time">5 mins ago</span>
                </div>
                <div className="activity-item">
                  <span className="activity-type">Purchase</span>
                  <span className="activity-description">New order #12345 from 'Jane Smith'.</span>
                  <span className="activity-time">1 hour ago</span>
                </div>
                <div className="activity-item">
                  <span className="activity-type">Update</span>
                  <span className="activity-description">Product list was updated.</span>
                  <span className="activity-time">3 hours ago</span>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-12">
              <div className="user-list-card">
                <h2>Top Users</h2>
                <ul className="user-list">
                  <li>
                    <span className="user-name">Alice Johnson</span>
                    <span className="user-details">20 orders</span>
                  </li>
                  <li>
                    <span className="user-name">Bob Williams</span>
                    <span className="user-details">15 orders</span>
                  </li>
                  <li>
                    <span className="user-name">Charlie Brown</span>
                    <span className="user-details">12 orders</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
    </>
  );
}
