import React, { useState, useEffect } from "react";
import { Search, MapPin, Briefcase, IndianRupee } from "lucide-react";
import "./JobList.css";
import logo from "../assets/logo.jpg";
import CreateJobModal from "../components/CreateJobModal"; // ✅ Import your modal
import axios from "axios";

const JobList = () => {
  const [salary, setSalary] = useState([50, 80]);
  const [jobs, setJobs] = useState([]); // ✅ jobs now come from backend
  const [openModal, setOpenModal] = useState(false);

  // ✅ Fetch jobs from backend
  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      const res = await axios.get("http://localhost:3003/api/jobs"); // change to your API endpoint
      setJobs(res.data);
    } catch (err) {
      console.error("Failed to load jobs:", err);
    }
  };

  return (
    <div className="joblist-page">
    
      <nav className="navbar">
        <div className="navbar-logo">
          <img src={logo} alt="logo" />
        </div>
        <ul className="navbar-links">
          <li>Home</li>
          <li>Find Jobs</li>
          <li>Find Talents</li>
          <li>About Us</li>
          <li>Testimonials</li>
        </ul>
        <button className="create-job-btn" onClick={() => setOpenModal(true)}>
          Create Jobs
        </button>
      </nav>
<div className="search-container">
  {/* Job Title Search */}
  <div className="search-box">
    <Search size={18} className="icon" />
    <input
      type="text"
      placeholder="Search By Job Title, Role"
      className="search-input"
    />
  </div>

  {/* Location Filter */}
  <div className="search-box">
    <MapPin size={18} className="icon" />
    <select className="search-select">
      <option>Preferred Location</option>
      <option>Chennai</option>
      <option>Bangalore</option>
      <option>Hyderabad</option>
    </select>
  </div>

  {/* Job Type Filter */}
  <div className="search-box">
    <Briefcase size={18} className="icon" />
    <select className="search-select">
      <option>Job type</option>
      <option>Full-Time</option>
      <option>Part-Time</option>
      <option>Remote</option>
    </select>
  </div>

  {/* Salary Range Filter */}
  <div className="search-box search-salary">
    <IndianRupee size={18} className="icon" />
    <span className="salary-label">Salary Per Month</span>
    <div className="range-wrapper">
      <input
        type="range"
        min="10"
        max="100"
        step="5"
        value={salary[0]}
        onChange={(e) => setSalary([parseInt(e.target.value), salary[1]])}
        className="range-slider"
      />
      <input
        type="range"
        min="10"
        max="100"
        step="5"
        value={salary[1]}
        onChange={(e) => setSalary([salary[0], parseInt(e.target.value)])}
        className="range-slider"
      />
      <div
        className="range-track-active"
        style={{
          left: `${((salary[0] - 10) / 90) * 100}%`,
          width: `${((salary[1] - salary[0]) / 90) * 100}%`,
        }}
      ></div>
    </div>
    <span className="salary-value">
      ₹{salary[0]}k - ₹{salary[1]}k
    </span>
  </div>
</div>



      <div className="job-list">
        {jobs.length === 0 ? (
          <p className="no-jobs">No jobs available. Please create one.</p>
        ) : (
          jobs.map((job) => (
            <div key={job.id} className="job-card">
              <span className="job-time">{job.posted}</span>
              <img src={job.companyLogo} alt="logo" className="job-logo" />
              <h3 className="job-title">{job.title}</h3>
              <div className="job-meta">
                <span>👤 {job.experience}</span>
                <span>🏢 {job.type}</span>
                <span>💰 {job.salary}</span>
              </div>
              <ul className="job-desc">
  {Array.isArray(job.description)
    ? job.description.map((desc, i) => <li key={i}>{desc}</li>)
    : job.description && <li>{job.description}</li>}
</ul>

              <button className="apply-btn">Apply Now</button>
            </div>
          ))
        )}
      </div>

      {/* ✅ Modal Component */}
      <CreateJobModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onCreated={loadJobs} // reload jobs after create
      />
    </div>
  );
};

export default JobList;
