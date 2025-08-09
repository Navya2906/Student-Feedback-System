import React, { useState } from "react";
import "./../styles/login.css";

function Login() {
  const [role, setRole] = useState("");

  const handleLogin = () => {
  if (!role) return alert("Please select a role");
  localStorage.setItem("role", role);
  window.location.href = `/${role}`;
};


  return (
    <div className="login-container">
      <h2>Login</h2>
      <select onChange={(e) => setRole(e.target.value)}>
        <option value="">Select Role</option>
        <option value="student">Student</option>
        <option value="teacher">Teacher</option>
        <option value="admin">Admin</option>
      </select>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
