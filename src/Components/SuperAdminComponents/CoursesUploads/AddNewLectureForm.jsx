
const AddNewLectureForm = () => {
  return (
    <div className="container my-4  p-4 border rounded shadow-sm bg-light">
      <h4 className="mb-4 text-primary fw-bold">All Courses Demo lectures : Add new</h4>
      <hr className="mb-4" />
      <div className="row mb-4 justify-content-center align-items-center">
        <div className="col-md-8 d-flex align-items-center justify-content-center">
          <label htmlFor="addSubject" className=" w-25 ">Add new subject:</label>
          <input
            type="text"
            className="form-control"
            id="addSubject"
            placeholder="Class | Subject | Chapter"
          />
        </div>
        <div className="col-md-3 d-grid">
          <button type="button" className="btn btn-theme">
            Create
          </button>
        </div>
      </div>
      <div className="mb-3">
        <label htmlFor="subjectDropdown" className="form-label">Subject:</label>
        <select className="form-select form-select-sm" id="subjectDropdown">
          <option>Computer Science</option>
          <option>Chemistry</option>
          <option>Mathematics</option>
          <option>Bio</option>

        </select>
      </div>

      <div className="mb-3">
        <label htmlFor="lectureTitle" className="form-label">Title:</label>
        <input type="text" className="form-control" id="lectureTitle" />
      </div>

      <div className="mb-3">
        <label htmlFor="lectureURL" className="form-label">URL:</label>
        <input type="text" className="form-control" id="lectureURL" />
      </div>

      <p className="text-muted fst-italic mt-4">
        This lecture should also directly update to best tutor free demo page, student & parent portals
      </p>
      <div className="d-flex justify-content-end mt-4">
        <button type="submit" className="btn btn-theme btn-sm">
          Save
        </button>
        <button type="submit" className="btn btn-theme btn-sm">
          Save
        </button>
      </div>
    </div>
  );
};

export default AddNewLectureForm;