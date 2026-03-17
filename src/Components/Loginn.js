import React, { useState } from 'react'

const Loginn = ({ setUser }) => {

const [formData, setFormData] = useState({
  email: "",
  password: ""
});

const [error, setError] = useState("");

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value
  });
};

// fake JWT generator
const generateToken = (email) => {
  return btoa(email + ":" + new Date().getTime());
};

const handleSubmit = (e) => {
  e.preventDefault();

  const storedUser = JSON.parse(localStorage.getItem("user"));

  if (!storedUser) {
    setError("No user found. Please signup first.");
    return;
  }

  if (
    storedUser.email === formData.email &&
    storedUser.password === formData.password
  ) {
    const token = generateToken(formData.email);

    localStorage.setItem("token", token);
    localStorage.setItem("isLoggedIn", true);

    setUser(storedUser);

    alert("Login successful");

  } else {
    setError("Invalid email or password");
  }
};

  return (
    <div className="container-fluid bg-primary">
      <div className="container d-flex justify-content-center">

        <form onSubmit={handleSubmit} className="signUP mt-5 p-3 mb-5 bg-white rounded-3 w-25">

          <div className="d-flex justify-content-center p-2 text-primary">
            <h2>Log in</h2>
          </div>

          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
            className="w-100 mb-3 p-2"
          />

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            className="w-100 mb-3 p-2"
          />

          <div className="d-flex justify-content-center">
            <button type="submit" className="bg-primary text-white rounded-2 p-2 border-0">
              Log in
            </button>
          </div>

          <p style={{ color: "red" }}>{error}</p>

        </form>
      </div>
    </div>
  );
};

export default Loginn;
