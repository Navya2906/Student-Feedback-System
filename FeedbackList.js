import React from "react";

function FeedbackList({ feedbacks }) {
  return (
    <div>
      <h3>Feedback Received</h3>
      <ul>
        {feedbacks.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default FeedbackList;
