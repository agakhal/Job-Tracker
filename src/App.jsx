import { useEffect, useState } from "react";
import "./App.css";

const STATUSES = ["Applied", "Waitlist", "Interview", "Offer", "Rejected"];

function loadJobs() {
  try {
    return JSON.parse(localStorage.getItem("jobs")) || [];
  } catch {
    return [];
  }
}

export default function App() {
  const [jobs, setJobs] = useState(loadJobs);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [date, setDate] = useState("");
  const [link, setLink] = useState(""); 
  const [filter, setFilter] = useState("All");

  // save whenever the jobs list changes
  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  function addJob(e) {
    e.preventDefault(); // stops the page from reloading
    const newJob = {
      id: crypto.randomUUID(),
      company,
      role,
      date,
      link,
      status: "Applied",
    };
    setJobs([...jobs, newJob]);
    setCompany("");
    setRole("");
    setDate("");
    setLink("");
  }

  function deleteJob(id) {
    setJobs(jobs.filter((job) => job.id !== id));
  }

  function changeStatus(id, newStatus) {
    setJobs(
      jobs.map((job) =>
        job.id === id ? { ...job, status: newStatus } : job
      )
    );
  }

  const shownJobs =
    filter === "All" ? jobs : jobs.filter((job) => job.status === filter);

  return (
    <main>
      <h1>Job Tracker</h1>

      <form onSubmit={addJob}>
        <input
          aria-label="Company"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
        />
        <input
          aria-label="Role"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
        />
        <input
          aria-label="Date applied"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <input
        aria-label= "Job link"
        placeholder= "Job link"
        value={link}
        onChange={(e) => setLink(e.target.value)}
        type="url"
        />
        <button type="submit">Add</button>
      </form>

      <label>
        Show:{" "}
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          {STATUSES.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </label>

      {shownJobs.length === 0 && <p>No applications to show.</p>}

      <ul>
        {shownJobs.map((job) => (
          <li key={job.id}>
            <div className="details">
              <strong>{job.company}</strong>
              <span>{job.role}</span>
              <small>Applied on {job.date}</small>
              {job.link && (
  <a href={job.link} target="_blank" rel="noreferrer">View posting</a>
)}
            </div>
            <select
              aria-label={`Status for ${job.company}`}
              value={job.status}
              onChange={(e) => changeStatus(job.id, e.target.value)}
            >
              {STATUSES.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
            <button onClick={() => deleteJob(job.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
