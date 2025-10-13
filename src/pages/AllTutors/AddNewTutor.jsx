import {NavLink} from 'react-router-dom';
function  AddNewTutor  () {
    return (
        <div className="container mt-5">
            <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                    <h5 className="card-title mb-4">Add New Tutor</h5>
                    <div className="row g-4">
                        <div className="col-md-8">
                            <div className="row g-4">
                                {/* Name and Email */}
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <label htmlFor="name" className="form-label fw-bold">Name <span className="text-danger">*</span></label>
                                        <input type="text" className="form-control" id="name" required />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <label htmlFor="email" className="form-label fw-bold">Email <span className="text-danger">*</span></label>
                                        <input type="email" className="form-control" id="email" required />
                                    </div>
                                </div>

                                {/* Password and Confirm Password */}
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <label htmlFor="password" className="form-label fw-bold">Password <span className="text-danger">*</span></label>
                                        <input type="password" className="form-control" id="password" required />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <label htmlFor="confirmPassword" className="form-label fw-bold">Confirm Password <span className="text-danger">*</span></label>
                                        <input type="password" className="form-control" id="confirmPassword" required />
                                    </div>
                                </div>

                                {/* Phone and Roles */}
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <label htmlFor="phone" className="form-label fw-bold">Phone <span className="text-danger">*</span></label>
                                        <input type="tel" className="form-control" id="phone" required />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-group">
                                        <label htmlFor="roles" className="form-label fw-bold">Roles</label>
                                        <input type="text" className="form-control" id="roles" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Profile Image Upload */}
                        <div className="col-md-4 d-flex justify-content-center align-items-center">
                            <div className="text-center p-3 rounded-3" style={{ border: '2px dashed #dee2e6', backgroundColor: '#f8f9fa' }}>
                                <p className="mb-2 fw-bold">Profile Image(100x100)</p>
                                <div className="mb-3 d-flex justify-content-center align-items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="#0d6efd" className="bi bi-cloud-arrow-up" viewBox="0 0 16 16">
                                        <path fillRule="evenodd" d="M7.646 5.146a.5.5 0 0 1 .708 0l2 2a.5.5 0 0 1-.708.708L8.5 6.707V10.5a.5.5 0 0 1-1 0V6.707L6.354 7.854a.5.5 0 1 1-.708-.708l2-2z" />
                                        <path d="M4.406 3.342A5.53 5.53 0 0 1 8 2c2.69 0 4.923 2 5.166 4.579A4.498 4.498 0 0 1 13 10.5h-1.342c-.083-.2-.178-.403-.277-.605A2.723 2.723 0 0 0 11 9.5a2.72 2.72 0 0 0-.277-.605c-.099-.202-.194-.405-.277-.605-1.385-1.66-3.72-2.316-5.83-1.63C3.65 6.556 2.6 8.356 2.6 10.5a.5.5 0 0 1 1 0c0-1.874 1.378-3.46 3.24-3.858.139-.03.284-.042.43-.042h.001A5.53 5.53 0 0 1 4.406 3.342z" />
                                    </svg>
                                </div>
                                <label htmlFor="profileImage" className="btn btn-sm btn-outline-primary">Choose file</label>
                                <input type="file" className="d-none" id="profileImage" />
                            </div>
                        </div>
                    </div>
                    
                    {/* Permission Section */}
                    <h5 className="fw-bold mt-5 mb-3">Permission</h5>
                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="card h-100 btn-theme p-3" >
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" value="" id="permission1" />
                                    <label className="form-check-label" htmlFor="permission1">Sd</label>
                                </div>
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" value="" id="permission2" />
                                    <label className="form-check-label" htmlFor="permission2">C</label>
                                </div>
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" value="" id="permission3" />
                                    <label className="form-check-label" htmlFor="permission3">Dsv</label>
                                </div>
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" value="" id="permission4" />
                                    <label className="form-check-label" htmlFor="permission4">Vsdv</label>
                                </div>
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" value="" id="permission5" />
                                    <label className="form-check-label" htmlFor="permission5">vsdv</label>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                             <div className="card h-100 p-3 btn-theme" >
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" value="" id="permission6" />
                                    <label className="form-check-label" htmlFor="permission6">Sd</label>
                                </div>
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" value="" id="permission7" />
                                    <label className="form-check-label" htmlFor="permission7">C</label>
                                </div>
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" value="" id="permission8" />
                                    <label className="form-check-label" htmlFor="permission8">Dsv</label>
                                </div>
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" value="" id="permission9" />
                                    <label className="form-check-label" htmlFor="permission9">Vsdv</label>
                                </div>
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" value="" id="permission10" />
                                    <label className="form-check-label" htmlFor="permission10">vsdv</label>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                             <div className="card h-100 p-3 btn-theme">
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" value="" id="permission11" />
                                    <label className="form-check-label" htmlFor="permission11">Sd</label>
                                </div>
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" value="" id="permission12" />
                                    <label className="form-check-label" htmlFor="permission12">C</label>
                                </div>
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" value="" id="permission13" />
                                    <label className="form-check-label" htmlFor="permission13">Dsv</label>
                                </div>
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" value="" id="permission14" />
                                    <label className="form-check-label" htmlFor="permission14">Vsdv</label>
                                </div>
                                <div className="form-check">
                                    <input className="form-check-input" type="checkbox" value="" id="permission15" />
                                    <label className="form-check-label" htmlFor="permission15">vsdv</label>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="d-flex justify-content-end mt-4">
                        <NavLink className='btn btn-theme btn-md mx-2' to='/operation-team'>Back</NavLink>
                         <button type="submit" className="btn btn-theme btn-md">Save / Update</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddNewTutor