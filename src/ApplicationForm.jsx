import { useState } from "react";

function ApplicationForm({ internship, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    education: "",
    skills: "",
    resume: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    onSubmit({
      ...internship,
      applicant: form,
      appliedOn: new Date().toLocaleDateString()
    });
  }

  return (
    <div className="application-form-page">
      <button className="back-button" onClick={onCancel}>
        ← Back
      </button>

      <div className="application-form-container">
        <h1>Apply for Internship</h1>
        <p className="form-subtitle">
          {internship.role} at {internship.company}
        </p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
        
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <label>Education</label>
          <input
            type="text"
            name="education"
            placeholder="Enter your education"
            value={form.education}
            onChange={handleChange}
            required
          />

          <label>Skills</label>
          <textarea
            name="skills"
            placeholder="Enter your skills"
            value={form.skills}
            onChange={handleChange}
            required
          />

          <label>Resume Link</label>
          <input
            type="url"
            name="resume"
            placeholder="Paste your resume link"
            value={form.resume}
            onChange={handleChange}
            required
          />

          <button type="submit" className="submit-application">
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}

export default ApplicationForm; 