import { NavLink } from "react-router-dom"

function CoursesDemoLectures(){
    return(
        <>
         <div className="d-flex justify-content-between align-items-center my-4">
    <h2 className="fw-bold">All Courses Demo lectures</h2>
    <NavLink to='add-new-lecture' className="btn btn-theme rounded-pill px-4 shadow">
      <i className='bx bx-plus me-1'></i> Add new
    </NavLink>
  </div>
  <h5 className="mt-4 mb-3 text-muted">Subject: Chemistry</h5>
  <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
    <div className="col">
      <div className="card h-100 shadow  border-0 rounded">
               <img src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="card-img-top" alt="Course Image"/>

        <div className="card-body">
          <h5 className="card-title fw-bold">Explore Marketing & Build Your Brand</h5>
          <p className="card-text text-muted">Design System</p>
        </div>
      </div>
    </div>
    <div className="col">
      <div className="card h-100 shadow border-0 rounded-3">
        <img src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="card-img-top" alt="Course Image"/>
        <div className="card-body">
          <h5 className="card-title fw-bold">Learn Coding & Advance Your Skills Up</h5>
          <p className="card-text text-muted">Design & Pattern</p>
        </div>
      </div>
    </div>
    <div className="col">
      <div className="card h-100 shadow border-0 rounded-3">
                <img src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="card-img-top" alt="Course Image"/>
        <div className="card-body">
          <h5 className="card-title fw-bold">Master Technology & Elevate Your Career</h5>
          <p className="card-text text-muted">Math & Technology</p>
        </div>
      </div>
    </div>
    <div className="col">
      <div className="card h-100 shadow border-0 rounded-3">
                <img src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="card-img-top" alt="Course Image"/>

        <div className="card-body">
          <h5 className="card-title fw-bold">Boost Creativity & Expand Your Horizons</h5>
          <p className="card-text text-muted">Design & Pattern</p>
        </div>
      </div>
    </div>
  </div>

  <h5 className="mt-5 mb-3 text-muted">Subject: Biology</h5>
  <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
    <div className="col">
      <div className="card h-100 shadow border-0 rounded-3">
                <img src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="card-img-top" alt="Course Image"/>

        <div className="card-body">
          <h5 className="card-title fw-bold">Explore Marketing & Build Your Brand</h5>
          <p className="card-text text-muted">Design System</p>
        </div>
      </div>
    </div>
    <div className="col">
      <div className="card h-100 shadow border-0 rounded-3">
                <img src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="card-img-top" alt="Course Image"/>

        <div className="card-body">
          <h5 className="card-title fw-bold">Learn Coding & Advance Your Skills Up</h5>
          <p className="card-text text-muted">Design & Pattern</p>
        </div>
      </div>
    </div>
    <div className="col">
      <div className="card h-100 shadow border-0 rounded-3">
                <img src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="card-img-top" alt="Course Image"/>

        <div className="card-body">
          <h5 className="card-title fw-bold">Master Technology & Elevate Your Career</h5>
          <p className="card-text text-muted">Math & Technology</p>
        </div>
      </div>
    </div>
    <div className="col">
      <div className="card h-100 shadow border-0 rounded-3">
                <img src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="card-img-top" alt="Course Image"/>

        <div className="card-body">
          <h5 className="card-title fw-bold">Boost Creativity & Expand Your Horizons</h5>
          <p className="card-text text-muted">Design & Pattern</p>
        </div>
      </div>
    </div>
  </div>
        </>
    )
}
export default CoursesDemoLectures