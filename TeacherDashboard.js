import React, { useEffect, useState } from "react";
import "../styles/dashboard.css";

function TeacherDashboard() {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    fetch("/api/feedback")
      .then((res) => res.json())
      .then((data) => setFeedbacks(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="dashboard teacher">
      <h2>Teacher Dashboard</h2>
      <table className="feedback-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Feedback</th>
          </tr>
        </thead>
        <tbody>
          {feedbacks.map((fb, idx) => (
            <tr key={idx}>
              <td>{idx + 1}</td>
              <td>{fb}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TeacherDashboard;
