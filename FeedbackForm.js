import React, { useState } from "react";

function FeedbackForm({ onSubmit }) {
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (feedback.trim()) {
      onSubmit(feedback);
      setFeedback("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <textarea
        placeholder="Enter your feedback..."
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
}

export default FeedbackForm;
