import React from 'react'

export default function NewEntryForm() {
  return (
     <div className="container py-5">
        <h2 className="form-header">New Entry:</h2>

        <form>
            <div className="row g-3">
                <div className="col-md-6 col-12">
                    <label for="date" className="form-label">Date</label>
                    <input type="date" className="form-control" id="date"/>
                </div>
                <div className="col-md-6 col-12">
                    <label for="studentName" className="form-label">Student Name</label>
                    <input type="text" className="form-control" id="studentName"/>
                </div>

                <div className="col-md-6 col-12">
                    <label for="class" className="form-label">Class</label>
                    <input type="text" className="form-control" id="class"/>
                </div>
                <div className="col-md-6 col-12">
                    <label for="country" className="form-label">Country</label>
                    <input type="text" className="form-control" id="country"/>
                </div>

                <div className="col-12 mb-3">
                    <label className="form-label">Subject</label>
                    <div className="d-flex align-items-center">
                        <div className="subject-box me-3">chemistry</div>
                        <div className="subject-box">biology</div>
                        <span className="plus-icon">+</span>
                    </div>
                </div>

                <div className="col-md-6 col-12">
                    <label for="timeSlot" className="form-label">Time slot</label>
                    <input type="text" className="form-control" id="timeSlot"/>
                </div>
                <div className="col-md-6 col-12">
                    <label for="daysPerWeek" className="form-label">Days / Week</label>
                    <input type="text" className="form-control" id="daysPerWeek"/>
                </div>

                <div className="col-md-6 col-12">
                    <label for="estimatedFee" className="form-label">Estimated fee</label>
                    <input type="text" className="form-control" id="estimatedFee"/>
                </div>
                <div className="col-md-6 col-12">
                    <label for="discount" className="form-label">Discount</label>
                    <input type="text" className="form-control" id="discount"/>
                </div>

                <div className="col-md-6 col-12">
                    <label for="status" className="form-label">Status</label>
                    <div className="input-group">
                        <select className="form-select" id="status">
                            <option selected>Home / Online</option>
                            <option value="home">Home</option>
                            <option value="online">Online</option>
                        </select>
                    </div>
                </div>
                <div className="col-md-6 col-12">
                    <label for="feedback" className="form-label">Feedback</label>
                    <input type="text" className="form-control" id="feedback"/>
                </div>
                
                <div className="col-12">
                    <label for="parentRequirements" className="form-label">Parent Requirements</label>
                    <input type="text" className="form-control" id="parentRequirements"/>
                </div>

                <div className="col-md-9 col-12">
                    <label for="referBy" className="form-label">Refer by</label>
                    <select className="form-select" id="referBy">
                        <option selected>Dropdown(ytube/fb/insta/person) / type option</option>
                        <option value="ytube">YouTube</option>
                        <option value="fb">Facebook</option>
                        <option value="insta">Instagram</option>
                        <option value="person">Person</option>
                    </select>
                </div>
                <div className="col-md-3 col-12 d-flex align-items-end justify-content-end mt-4">
                    <button type="submit" className="btn btn-theme d-flex align-items-center">
                        Save <span className="ms-2">→</span>
                    </button>
                </div>

            </div>
        </form>
    </div>
  )
}
