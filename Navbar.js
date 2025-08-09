import React from "react";
import { Link } from "react-router-dom";
import "./../styles/app.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Student Feedback System</h2>
      <div>
        <Link to="/student">Student</Link>
        <Link to="/teacher">Teacher</Link>
        <Link to="/admin">Admin</Link>
      </div>
    </nav>
  );
}

export default Navbar;
