import React, { useState } from "react";
import FeedbackForm from "../components/FeedbackForm";
import "../styles/dashboard.css";

function StudentDashboard() {
  const [submitted, setSubmitted] = useState(false);

  const submitFeedback = (feedback) => {
    fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ feedback })
    })
      .then(() => setSubmitted(true))
      .catch(err => console.error(err));
  };

  return (
    <div className="dashboard student">
      <h2>Student Dashboard</h2>
      {!submitted ? (
        <FeedbackForm onSubmit={submitFeedback} />
      ) : (
        <div className="success-message">✅ Thank you for your feedback!</div>
      )}
    </div>
  );
}

export default StudentDashboard;
