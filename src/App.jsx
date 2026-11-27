import React, { useEffect, useState } from "react";
import Auth from "./Auth";
import AdminApplications from "./AdminApplications";
import Notifications from "./Notifications";
import "./App.css";

const initialInternships = [
  {
    id: 1,
    company: "Google",
    role: "Frontend Developer Intern",
    category: "Web Development",
    location: "Bangalore",
    duration: "3 Months",
    stipend: "₹25,000/month",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    description: "Work on modern web applications and frontend development.",
    deadline: "2026-12-15"
  },
  {
    id: 2,
    company: "Infosys",
    role: "Java Developer Intern",
    category: "Software Development",
    location: "Chennai",
    duration: "6 Months",
    stipend: "₹15,000/month",
    skills: ["Java", "OOP", "SQL", "Spring Boot"],
    description: "Learn Java development and enterprise application development.",
    deadline: "2026-12-20"
  },
  {
    id: 3,
    company: "Microsoft",
    role: "Python Developer Intern",
    category: "Software Development",
    location: "Hyderabad",
    duration: "3 Months",
    stipend: "₹30,000/month",
    skills: ["Python", "Django", "SQL"],
    description: "Build applications using Python and modern development tools.",
    deadline: "2026-12-18"
  },
  {
    id: 4,
    company: "Adobe",
    role: "UI/UX Designer Intern",
    category: "Design",
    location: "Noida",
    duration: "3 Months",
    stipend: "₹20,000/month",
    skills: ["Figma", "UI Design", "UX Research"],
    description: "Create user-friendly designs and improve user experiences.",
    deadline: "2026-12-25"
  },
  {
    id: 5,
    company: "Amazon",
    role: "Cloud Computing Intern",
    category: "Cloud Computing",
    location: "Bangalore",
    duration: "6 Months",
    stipend: "₹28,000/month",
    skills: ["AWS", "Linux", "Cloud Computing"],
    description: "Explore cloud infrastructure and cloud-based applications.",
    deadline: "2026-12-30"
  },
  {
    id: 6,
    company: "Deloitte",
    role: "Data Analyst Intern",
    category: "Data Science",
    location: "Chennai",
    duration: "3 Months",
    stipend: "₹18,000/month",
    skills: ["Python", "Excel", "SQL", "Power BI"],
    description: "Analyze data and create meaningful business insights.",
    deadline: "2026-12-22"
  }
];

const categories = [
  "All",
  "Web Development",
  "Software Development",
  "Cloud Computing",
  "Design",
  "Data Science"
];

function getStorage(key, fallback) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

// GET TODAY'S DATE IN LOCAL TIME

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// CHECK DEADLINE STATUS

function getDeadlineInfo(deadline) {
  if (!deadline) {
    return {
      label: "No Deadline",
      status: "no-deadline",
      expired: false
    };
  }

  const today = getTodayDate();

  if (deadline < today) {
    return {
      label: "Closed",
      status: "closed",
      expired: true
    };
  }

  const todayDate = new Date(`${today}T00:00:00`);
  const deadlineDate = new Date(`${deadline}T00:00:00`);

  const difference = Math.ceil(
    (deadlineDate - todayDate) / (1000 * 60 * 60 * 24)
  );

  if (difference <= 7) {
    return {
      label: "Closing Soon",
      status: "closing-soon",
      expired: false
    };
  }

  return {
    label: "Open",
    status: "open",
    expired: false
  };
}

// FORMAT DEADLINE

function formatDeadline(deadline) {
  if (!deadline) return "Not specified";

  return new Date(`${deadline}T00:00:00`).toLocaleDateString();
}

function App() {
  const [user, setUser] = useState(() =>
    getStorage("currentUser", null)
  );

  const [isAdmin, setIsAdmin] = useState(false);
  const [page, setPage] = useState("home");

  const [internships, setInternships] = useState(() =>
    getStorage("internships", initialInternships)
  );

  const [saved, setSaved] = useState(() =>
    getStorage("savedInternships", [])
  );

  const [applications, setApplications] = useState(() =>
    getStorage("applications", [])
  );

  const [profile, setProfile] = useState(() =>
    getStorage("userProfile", {})
  );

  const [notifications, setNotifications] = useState(() =>
    getStorage("notifications", [])
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);

  const [applicationForm, setApplicationForm] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    coverLetter: ""
  });

  const [resume, setResume] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const emptyInternshipForm = {
    company: "",
    role: "",
    category: "Web Development",
    location: "",
    duration: "",
    stipend: "",
    skills: "",
    description: "",
    deadline: ""
  };

  const [internshipForm, setInternshipForm] = useState(
    emptyInternshipForm
  );

  // SAVE DATA TO LOCAL STORAGE

  useEffect(() => {
    localStorage.setItem("internships", JSON.stringify(internships));
  }, [internships]);

  useEffect(() => {
    localStorage.setItem("savedInternships", JSON.stringify(saved));
  }, [saved]);

  useEffect(() => {
    localStorage.setItem("applications", JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem("userProfile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("notifications", JSON.stringify(notifications));
  }, [notifications]);

  // LOGIN

  const handleLogin = (loggedUser) => {
    setUser(loggedUser);
    localStorage.setItem("currentUser", JSON.stringify(loggedUser));
    setPage("home");
  };

  // LOGOUT

  const handleLogout = () => {
    setUser(null);
    setIsAdmin(false);
    localStorage.removeItem("currentUser");
    setPage("home");
  };

  // ADMIN LOGIN

  const handleAdminLogin = () => {
    const password = window.prompt("Enter Admin Password");

    if (password === "admin123") {
      setIsAdmin(true);
      setPage("admin");
    } else if (password !== null) {
      alert("Incorrect Admin Password!");
    }
  };

  // SEARCH AND FILTER

  const filteredInternships = internships.filter((internship) => {
    const matchesSearch =
      internship.company.toLowerCase().includes(search.toLowerCase()) ||
      internship.role.toLowerCase().includes(search.toLowerCase()) ||
      internship.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || internship.category === category;

    return matchesSearch && matchesCategory;
  });

  // SAVE / UNSAVE INTERNSHIP

  const toggleSave = (id) => {
    if (saved.includes(id)) {
      setSaved(saved.filter((item) => item !== id));
    } else {
      setSaved([...saved, id]);
    }
  };

  // OPEN INTERNSHIP DETAILS

  const openDetails = (internship) => {
    setSelected(internship);
    setPage("details");
  };

  // APPLY FOR INTERNSHIP

  const handleApply = (event) => {
    event.preventDefault();

    if (!user) {
      alert("Please login before applying.");
      return;
    }

    if (getDeadlineInfo(selected.deadline).expired) {
      alert("Sorry! The application deadline has passed.");
      setPage("details");
      return;
    }

    if (
      !applicationForm.name ||
      !applicationForm.email ||
      !applicationForm.phone
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const alreadyApplied = applications.some(
      (app) =>
        app.email === user.email &&
        app.internshipId === selected.id
    );

    if (alreadyApplied) {
      alert("You have already applied for this internship.");
      return;
    }

    const newApplication = {
      id: Date.now(),
      internshipId: selected.id,
      name: applicationForm.name,
      email: applicationForm.email,
      phone: applicationForm.phone,
      college: applicationForm.college,
      coverLetter: applicationForm.coverLetter,
      company: selected.company,
      role: selected.role,
      date: new Date().toLocaleDateString(),
      status: "Pending",
      resumeName: resume ? resume.name : "",
      resumeData: resume ? resume.data : ""
    };

    setApplications([...applications, newApplication]);

    setApplicationForm({
      name: "",
      email: "",
      phone: "",
      college: "",
      coverLetter: ""
    });

    setResume(null);

    alert("Application submitted successfully!");

    setPage("myApplications");
  };

  // RESUME UPLOAD

  const handleResumeUpload = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please upload a PDF resume.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Resume size should be less than 2MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setResume({
        name: file.name,
        data: reader.result
      });
    };

    reader.readAsDataURL(file);
  };

  // DOWNLOAD RESUME

  const downloadResume = (application) => {
    if (!application.resumeData) {
      alert("No resume available.");
      return;
    }

    const link = document.createElement("a");
    link.href = application.resumeData;
    link.download = application.resumeName || "Resume.pdf";
    link.click();
  };

  // UPDATE APPLICATION STATUS + CREATE NOTIFICATION

  const updateStatus = (id, newStatus) => {
    const application = applications.find(
      (app) => app.id === id
    );

    if (!application || application.status === newStatus) {
      return;
    }

    setApplications((previous) =>
      previous.map((app) =>
        app.id === id
          ? { ...app, status: newStatus }
          : app
      )
    );

    const newNotification = {
      id: Date.now(),
      email: application.email,
      title: "Application Status Updated",
      message: `Your application for ${application.role} at ${application.company} is now ${newStatus}.`,
      date: new Date().toLocaleString(),
      read: false
    };

    setNotifications((previous) => [
      newNotification,
      ...previous
    ]);
  };

  // MARK ONE NOTIFICATION AS READ

  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === id &&
        notification.email === user.email
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  // MARK ALL NOTIFICATIONS AS READ

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.email === user.email
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  // WITHDRAW APPLICATION

  const withdrawApplication = (id) => {
    const confirmWithdraw = window.confirm(
      "Are you sure you want to withdraw this application?"
    );

    if (confirmWithdraw) {
      setApplications(
        applications.filter((app) => app.id !== id)
      );
    }
  };

  // ADMIN ADD / UPDATE INTERNSHIP

  const handleInternshipSubmit = (event) => {
    event.preventDefault();

    if (internshipForm.deadline < getTodayDate()) {
      alert("Please select a future application deadline.");
      return;
    }

    const newInternship = {
      ...internshipForm,
      id: editingId || Date.now(),
      skills: internshipForm.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean)
    };

    if (editingId) {
      setInternships(
        internships.map((item) =>
          item.id === editingId ? newInternship : item
        )
      );

      alert("Internship updated successfully!");
    } else {
      setInternships([...internships, newInternship]);

      alert("Internship added successfully!");
    }

    setInternshipForm(emptyInternshipForm);
    setEditingId(null);
  };

  // EDIT INTERNSHIP

  const editInternship = (internship) => {
    setEditingId(internship.id);

    setInternshipForm({
      company: internship.company,
      role: internship.role,
      category: internship.category,
      location: internship.location,
      duration: internship.duration,
      stipend: internship.stipend,
      skills: internship.skills.join(", "),
      description: internship.description,
      deadline: internship.deadline || ""
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // DELETE INTERNSHIP

  const deleteInternship = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this internship?"
    );

    if (confirmDelete) {
      setInternships(
        internships.filter((item) => item.id !== id)
      );

      alert("Internship deleted successfully!");
    }
  };

  // PROFILE UPDATE

  const updateProfile = (event) => {
    event.preventDefault();

    setProfile({
      ...profile,
      name: event.target.name.value,
      phone: event.target.phone.value,
      college: event.target.college.value,
      skills: event.target.skills.value
    });

    alert("Profile updated successfully!");
  };

  // AUTHENTICATION PAGE

  if (!user && !isAdmin) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="app">

      {/* NAVBAR */}

      <nav className="navbar">
        <div className="logo" onClick={() => setPage("home")}>
          <span>Intern</span>Finder
        </div>

        <div className="nav-links">

          <button onClick={() => setPage("home")}>
            Home
          </button>

          <button onClick={() => setPage("saved")}>
            Saved
          </button>

          <button onClick={() => setPage("myApplications")}>
            My Applications
          </button>

          <button onClick={() => setPage("profile")}>
            Profile
          </button>

          {!isAdmin && (
            <button onClick={() => setPage("notifications")}>
              🔔 Notifications (
              {
                notifications.filter(
                  (n) => n.email === user.email && !n.read
                ).length
              }
              )
            </button>
          )}

          {!isAdmin && (
            <button onClick={handleAdminLogin}>
              Admin
            </button>
          )}

          {isAdmin && (
            <button onClick={() => setPage("admin")}>
              Admin Dashboard
            </button>
          )}

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>

        </div>
      </nav>

      {/* HOME PAGE */}

      {page === "home" && (
        <>
          <section className="hero">
            <p className="hero-label">YOUR CAREER STARTS HERE</p>

            <h1>
              Find Your Dream <span>Internship</span>
            </h1>

            <p>
              Discover opportunities, gain experience and build your future.
            </p>

            <input
              type="text"
              placeholder="Search company, role or location..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </section>

          <section className="stats">
            <div>
              <h2>{internships.length}</h2>
              <p>Internships</p>
            </div>

            <div>
              <h2>{saved.length}</h2>
              <p>Saved Internships</p>
            </div>

            <div>
              <h2>
                {applications.filter(
                  (app) => app.email === user.email
                ).length}
              </h2>
              <p>My Applications</p>
            </div>
          </section>

          <main className="content">
            <h2>Explore Internships</h2>

            <div className="category-list">
              {categories.map((item) => (
                <button
                  key={item}
                  className={category === item ? "active-category" : ""}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="internship-grid">
              {filteredInternships.map((internship) => {
                const deadlineInfo = getDeadlineInfo(internship.deadline);

                return (
                  <div className="internship-card" key={internship.id}>
                    <div className="card-top">
                      <span className="category-tag">
                        {internship.category}
                      </span>

                      <button
                        className="save-btn"
                        onClick={() => toggleSave(internship.id)}
                      >
                        {saved.includes(internship.id) ? "♥" : "♡"}
                      </button>
                    </div>

                    <span className={`deadline-badge ${deadlineInfo.status}`}>
                      {deadlineInfo.label}
                    </span>

                    <h3>{internship.role}</h3>

                    <h4>{internship.company}</h4>

                    <p>📍 {internship.location}</p>
                    <p>⏳ {internship.duration}</p>
                    <p>💰 {internship.stipend}</p>
                    <p>📅 Deadline: {formatDeadline(internship.deadline)}</p>

                    <div className="skills">
                      {internship.skills.map((skill, index) => (
                        <span key={index}>{skill}</span>
                      ))}
                    </div>

                    <button
                      className="primary-btn"
                      onClick={() => openDetails(internship)}
                    >
                      View Details
                    </button>
                  </div>
                );
              })}
            </div>

            {filteredInternships.length === 0 && (
              <div className="empty-state">
                <h3>No internships found</h3>
                <p>Try another search or category.</p>
              </div>
            )}
          </main>
        </>
      )}

      {/* INTERNSHIP DETAILS */}

      {page === "details" && selected && (
        <section className="page-section">
          <button className="back-btn" onClick={() => setPage("home")}>
            ← Back to Home
          </button>

          <div className="details-card">
            <span className="category-tag">{selected.category}</span>

            <h1>{selected.role}</h1>

            <h2>{selected.company}</h2>

            <p>📍 {selected.location}</p>
            <p>⏳ {selected.duration}</p>
            <p>💰 {selected.stipend}</p>
            <p>📅 Application Deadline: {formatDeadline(selected.deadline)}</p>

            <span className={`deadline-badge ${getDeadlineInfo(selected.deadline).status}`}>
              {getDeadlineInfo(selected.deadline).label}
            </span>

            <h3>About this Internship</h3>
            <p>{selected.description}</p>

            <h3>Required Skills</h3>

            <div className="skills">
              {selected.skills.map((skill, index) => (
                <span key={index}>{skill}</span>
              ))}
            </div>

            {getDeadlineInfo(selected.deadline).expired ? (
              <button className="cancel-btn" disabled>
                Applications Closed
              </button>
            ) : (
              <button
                className="primary-btn"
                onClick={() => {
                  setApplicationForm({
                    name: user.name || "",
                    email: user.email || "",
                    phone: "",
                    college: "",
                    coverLetter: ""
                  });

                  setPage("apply");
                }}
              >
                Apply Now
              </button>
            )}
          </div>
        </section>
      )}

      {/* APPLICATION FORM */}

      {page === "apply" && selected && (
        <section className="page-section">
          <button
            className="back-btn"
            onClick={() => setPage("details")}
          >
            ← Back
          </button>

          <div className="form-card">
            <h1>Apply for Internship</h1>

            <p>
              {selected.role} at {selected.company}
            </p>

            <form onSubmit={handleApply}>
              <label>Full Name *</label>

              <input
                required
                value={applicationForm.name}
                onChange={(e) =>
                  setApplicationForm({
                    ...applicationForm,
                    name: e.target.value
                  })
                }
              />

              <label>Email *</label>

              <input
                type="email"
                required
                value={applicationForm.email}
                onChange={(e) =>
                  setApplicationForm({
                    ...applicationForm,
                    email: e.target.value
                  })
                }
              />

              <label>Phone Number *</label>

              <input
                required
                value={applicationForm.phone}
                onChange={(e) =>
                  setApplicationForm({
                    ...applicationForm,
                    phone: e.target.value
                  })
                }
              />

              <label>College Name</label>

              <input
                value={applicationForm.college}
                onChange={(e) =>
                  setApplicationForm({
                    ...applicationForm,
                    college: e.target.value
                  })
                }
              />

              <label>Cover Letter</label>

              <textarea
                value={applicationForm.coverLetter}
                onChange={(e) =>
                  setApplicationForm({
                    ...applicationForm,
                    coverLetter: e.target.value
                  })
                }
              />

              <label>Upload Resume (PDF, maximum 2MB)</label>

              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleResumeUpload}
              />

              {resume && <p>Selected: {resume.name}</p>}

              <button className="primary-btn" type="submit">
                Submit Application
              </button>
            </form>
          </div>
        </section>
      )}

      {/* SAVED INTERNSHIPS */}

      {page === "saved" && (
        <section className="page-section">
          <h1>Saved Internships</h1>

          <div className="internship-grid">
            {internships
              .filter((item) => saved.includes(item.id))
              .map((internship) => {
                const deadlineInfo = getDeadlineInfo(internship.deadline);

                return (
                  <div className="internship-card" key={internship.id}>
                    <span className={`deadline-badge ${deadlineInfo.status}`}>
                      {deadlineInfo.label}
                    </span>

                    <h3>{internship.role}</h3>
                    <h4>{internship.company}</h4>
                    <p>{internship.location}</p>
                    <p>📅 Deadline: {formatDeadline(internship.deadline)}</p>

                    <button
                      className="primary-btn"
                      onClick={() => openDetails(internship)}
                    >
                      View Details
                    </button>

                    <button
                      className="cancel-btn"
                      onClick={() => toggleSave(internship.id)}
                    >
                      Remove
                    </button>
                  </div>
                );
              })}
          </div>

          {saved.filter((id) =>
            internships.some((item) => item.id === id)
          ).length === 0 && (
            <div className="empty-state">
              <h3>No saved internships yet</h3>
              <p>Save internships to view them here.</p>
            </div>
          )}
        </section>
      )}

      {/* NOTIFICATIONS PAGE */}

      {page === "notifications" && (
        <Notifications
          notifications={notifications.filter(
            (n) => n.email === user.email
          )}
          markAsRead={markAsRead}
          markAllAsRead={markAllAsRead}
          goBack={() => setPage("home")}
        />
      )}

      {/* MY APPLICATIONS */}

      {page === "myApplications" && (
        <section className="page-section">
          <h1>My Applications</h1>

          <div className="internship-grid">
            {applications
              .filter((app) => app.email === user.email)
              .map((app) => (
                <div className="internship-card" key={app.id}>
                  <span className="category-tag">{app.status}</span>

                  <h3>{app.role}</h3>
                  <h4>{app.company}</h4>

                  <p>Applied on: {app.date}</p>
                  <p>Phone: {app.phone}</p>

                  <button
                    className="cancel-btn"
                    onClick={() => withdrawApplication(app.id)}
                  >
                    Withdraw Application
                  </button>
                </div>
              ))}
          </div>

          {applications.filter(
            (app) => app.email === user.email
          ).length === 0 && (
            <div className="empty-state">
              <h3>No applications yet</h3>
              <p>Your submitted applications will appear here.</p>
            </div>
          )}
        </section>
      )}

      {/* PROFILE */}

      {page === "profile" && (
        <section className="page-section">
          <div className="form-card">
            <h1>My Profile</h1>

            <form onSubmit={updateProfile}>
              <label>Name</label>
              <input
                name="name"
                defaultValue={profile.name || user.name || ""}
              />

              <label>Email</label>
              <input value={user.email} disabled />

              <label>Phone</label>
              <input name="phone" defaultValue={profile.phone || ""} />

              <label>College</label>
              <input name="college" defaultValue={profile.college || ""} />

              <label>Skills</label>
              <textarea
                name="skills"
                defaultValue={profile.skills || ""}
              />

              <button className="primary-btn" type="submit">
                Update Profile
              </button>
            </form>
          </div>
        </section>
      )}

      {/* ADMIN DASHBOARD */}

      {page === "admin" && isAdmin && (
        <section className="page-section admin-section">
          <div className="admin-header">
            <div>
              <p className="hero-label">ADMIN PANEL</p>
              <h1>Admin Dashboard</h1>
              <p>Manage internships and student applications.</p>
            </div>
          </div>

          <div className="admin-form-actions">
            <button
              className="primary-btn"
              onClick={() => setPage("adminApplications")}
            >
              Manage Applications
            </button>

            <button
              className="cancel-btn"
              onClick={() => {
                setIsAdmin(false);
                setPage("home");
              }}
            >
              Exit Admin
            </button>
          </div>

          <div className="admin-stats">
            <div className="stat-card">
              <h2>{internships.length}</h2>
              <p>Total Internships</p>
            </div>

            <div className="stat-card">
              <h2>{applications.length}</h2>
              <p>Total Applications</p>
            </div>

            <div className="stat-card">
              <h2>
                {applications.filter(
                  (app) => app.status === "Selected"
                ).length}
              </h2>
              <p>Selected Students</p>
            </div>
          </div>

          {/* ADD INTERNSHIP FORM */}

          <div className="form-card admin-form">
            <h2>{editingId ? "Edit Internship" : "Add New Internship"}</h2>

            <form onSubmit={handleInternshipSubmit}>
              <label>Company Name</label>
              <input
                required
                value={internshipForm.company}
                onChange={(e) =>
                  setInternshipForm({
                    ...internshipForm,
                    company: e.target.value
                  })
                }
              />

              <label>Internship Role</label>
              <input
                required
                value={internshipForm.role}
                onChange={(e) =>
                  setInternshipForm({
                    ...internshipForm,
                    role: e.target.value
                  })
                }
              />

              <label>Category</label>
              <select
                value={internshipForm.category}
                onChange={(e) =>
                  setInternshipForm({
                    ...internshipForm,
                    category: e.target.value
                  })
                }
              >
                {categories
                  .filter((item) => item !== "All")
                  .map((item) => (
                    <option key={item}>{item}</option>
                  ))}
              </select>

              <label>Location</label>
              <input
                required
                value={internshipForm.location}
                onChange={(e) =>
                  setInternshipForm({
                    ...internshipForm,
                    location: e.target.value
                  })
                }
              />

              <label>Duration</label>
              <input
                required
                value={internshipForm.duration}
                onChange={(e) =>
                  setInternshipForm({
                    ...internshipForm,
                    duration: e.target.value
                  })
                }
              />

              <label>Stipend</label>
              <input
                required
                value={internshipForm.stipend}
                onChange={(e) =>
                  setInternshipForm({
                    ...internshipForm,
                    stipend: e.target.value
                  })
                }
              />

              <label>Skills (comma separated)</label>
              <input
                required
                value={internshipForm.skills}
                onChange={(e) =>
                  setInternshipForm({
                    ...internshipForm,
                    skills: e.target.value
                  })
                }
              />

              <label>Description</label>
              <textarea
                required
                value={internshipForm.description}
                onChange={(e) =>
                  setInternshipForm({
                    ...internshipForm,
                    description: e.target.value
                  })
                }
              />

              {/* NEW DEADLINE FIELD */}

              <label>Application Deadline *</label>
              <input
                type="date"
                required
                min={getTodayDate()}
                value={internshipForm.deadline}
                onChange={(e) =>
                  setInternshipForm({
                    ...internshipForm,
                    deadline: e.target.value
                  })
                }
              />

              <div className="admin-form-actions">
                <button className="primary-btn" type="submit">
                  {editingId ? "Update Internship" : "Add Internship"}
                </button>

                {editingId && (
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => {
                      setEditingId(null);
                      setInternshipForm(emptyInternshipForm);
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* MANAGE INTERNSHIPS */}

          <h2 className="admin-list-title">Manage Internships</h2>

          <div className="internship-grid">
            {internships.map((internship) => {
              const deadlineInfo = getDeadlineInfo(internship.deadline);

              return (
                <div className="internship-card" key={internship.id}>
                  <span className={`deadline-badge ${deadlineInfo.status}`}>
                    {deadlineInfo.label}
                  </span>

                  <h3>{internship.role}</h3>
                  <h4>{internship.company}</h4>
                  <p>{internship.location}</p>
                  <p>📅 Deadline: {formatDeadline(internship.deadline)}</p>

                  <div className="admin-form-actions">
                    <button
                      className="primary-btn"
                      onClick={() => editInternship(internship)}
                    >
                      Edit
                    </button>

                    <button
                      className="cancel-btn"
                      onClick={() => deleteInternship(internship.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ADMIN APPLICATION MANAGEMENT */}

      {page === "adminApplications" && isAdmin && (
        <AdminApplications
          applications={applications}
          updateStatus={updateStatus}
          downloadResume={downloadResume}
          goBack={() => setPage("admin")}
        />
      )}

    </div>
  );
}

export default App;