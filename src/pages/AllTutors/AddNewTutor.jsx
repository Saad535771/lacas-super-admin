import { useState, useRef } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import LoadingBar from "react-top-loading-bar";


export default function AddNewTutor() {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  const navigate = useNavigate();
  const loadingRef = useRef(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phoneNumber: "",
    bio: "",
    subjects: "",
    experience: "",
    qualifications: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    loadingRef.current.continuousStart();
    setMessage("Please wait...");

    try {
      const payload = {
        ...formData,
        role: "TUTOR",
        subjects: formData.subjects.split(",").map((s) => s.trim()),
        qualifications: formData.qualifications.split(",").map((q) => q.trim()),
      };

      const res = await axios.post(`${baseUrl}auth/register`, payload, {
        headers: { "Content-Type": "application/json" },
      });

      if (res.status === 200 || res.status === 201) {
        setMessage("Tutor registered successfully!");
        loadingRef.current.complete();

        setTimeout(() => {
          navigate("/all-tutors");
        }, 1000);
      }
    } catch (error) {
      console.error(error);
      setMessage("Error while registering! Please try again.");
      loadingRef.current.complete();
    }
  };

  return (
    <>
      <LoadingBar color="#164078" ref={loadingRef} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="container-fluid py-4"
      >
        <div className="row justify-content-center">
          <div className="col-12 p-0">
            <div
              className="card shadow-lg border-0 rounded-4"
              style={{ backgroundColor: "#f8f9fa" }}
            >
              <div
                className="card-header text-white text-center rounded-top-4"
                style={{
                  background:
                    "linear-gradient(90deg, #164078 0%, #1a5fa1 100%)",
                }}
              >
                <h3 className=" fw-bold d-flex align-items-center justify-content-center gap-2 m-0">
                   Register as Tutor
                </h3>
              </div>
              <div className="card-body m-0 p-4">
                <form onSubmit={handleSubmit}>
                  {/* Personal Info */}
                  <h5 className="fw-semibold text-black mb-3 d-flex align-items-center gap-2">
                   Personal Information
                  </h5>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        First Name
                      </label>
                      <input
                        type="text"
                        className="form-control shadow-sm"
                        name="firstName"
                        onChange={handleChange}
                        placeholder="Enter first name"
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Last Name
                      </label>
                      <input
                        type="text"
                        className="form-control shadow-sm"
                        name="lastName"
                        onChange={handleChange}
                        placeholder="Enter last name"
                        required
                      />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Email Address
                      </label>
                      <input
                        type="email"
                        className="form-control shadow-sm"
                        name="email"
                        onChange={handleChange}
                        placeholder="example@domain.com"
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">Password</label>
                      <input
                        type="password"
                        className="form-control shadow-sm"
                        name="password"
                        onChange={handleChange}
                        placeholder="********"
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold d-flex align-items-center gap-2">
                      Phone Number
                    </label>
                    <input
                      type="text"
                      className="form-control shadow-sm"
                      name="phoneNumber"
                      onChange={handleChange}
                      placeholder="+92 300 1234567"
                      required
                    />
                  </div>

                  {/* Professional Info */}
                  <h5 className="fw-semibold text-black mb-3 mt-4 d-flex align-items-center gap-2">
                     Professional Details
                  </h5>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">Bio</label>
                    <textarea
                      className="form-control shadow-sm"
                      name="bio"
                      rows="3"
                      onChange={handleChange}
                      placeholder="Tell us about yourself..."
                    ></textarea>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Subjects (comma separated)
                      </label>
                      <input
                        type="text"
                        className="form-control shadow-sm"
                        name="subjects"
                        onChange={handleChange}
                        placeholder="Math, Physics, English"
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">
                        Experience (in years)
                      </label>
                      <input
                        type="text"
                        className="form-control shadow-sm"
                        name="experience"
                        onChange={handleChange}
                        placeholder="e.g. 3 years"
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold d-flex align-items-center gap-2">
                      Qualifications (comma separated)
                    </label>
                    <input
                      type="text"
                      className="form-control shadow-sm"
                      name="qualifications"
                      onChange={handleChange}
                      placeholder="BS Computer Science, M.Ed"
                    />
                  </div>
                  <div className="d-grid mt-4">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="btn fw-bold py-2 text-white shadow"
                      style={{
                        background:
                          "linear-gradient(90deg, #164078 0%, #1a5fa1 100%)",
                      }}
                    >
                      Register Now
                    </motion.button>
                  </div>
                </form>
                {message && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center mt-4 fw-semibold text-secondary">
                    {message}
                  </motion.p>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
