import React, { useEffect, useState } from "react";
import "../styles/dashboard.css";

function AdminDashboard() {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    fetch("/api/feedback")
      .then((res) => res.json())
      .then((data) => setFeedbacks(data))
      .catch(err => console.error(err));
  }, []);

  const exportCSV = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      feedbacks.map(f => `"${f}"`).join("\n");
    const a = document.createElement("a");
    a.href = encodeURI(csvContent);
    a.download = "feedback_report.csv";
    a.click();
  };

  return (
    <div className="dashboard admin">
      <h2>Admin Dashboard</h2>
      <button onClick={exportCSV}>Export Report</button>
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

export default AdminDashboard;
