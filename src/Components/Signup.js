import { useState } from "react";

const Signup = ({ switchToLogin }) => {
  const [users, setUsers] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const handleChange = (e) => {
    setUsers({
      ...users,
      [e.target.name]: e.target.value,
    });
  };

  const generateToken = (email) => {
    return btoa(email + ":" + new Date().getTime());
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (users.password !== users.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // Generate token
    const token = generateToken(users.email);

    // Save user + token
    localStorage.setItem("token", token);
    const { confirmPassword, ...userData } = users;
    localStorage.setItem("user", JSON.stringify(userData));

    alert("Signup successful");

    console.log("Token:", token);
  };

  return (
    <div className="container-fluid bg-primary">
      <div className="container  d-flex justify-content-center">
        <form
          onSubmit={handleSubmit}
          className="signUP mt-5 p-3 mb-5 bg-white rounded-3 w-25"
        >
          <div className="d-flex justify-content-center p-2 text-primary">
            <h2>SignUp</h2>
          </div>
          <div>
            <input
              name="name"
              value={users.name}
              onChange={handleChange}
              type="text"
              placeholder="Enter Name"
              required
              className="w-100 mb-3 p-2"
            />
          </div>
          <div>
            <input
              name="email"
              value={users.email}
              onChange={handleChange}
              type="text"
              placeholder="Enter email"
              required
              className="w-100 mb-3 p-2"
            />
          </div>
          <div>
            <input
              name="password"
              value={users.password}
              onChange={handleChange}
              type="password"
              placeholder="Enter password"
              required
              className="w-100 mb-3 p-2"
            />
          </div>
          <div>
            <input
              name="confirmPassword"
              value={users.confirmPassword}
              onChange={handleChange}
              type="password"
              placeholder="Enter confirm password"
              required
              className="w-100 mb-3 p-2"
            />
          </div>
          <div className="d-flex justify-content-center ">
            <button className="bg-primary text-white rounded-2 p-2 border-0 ">
              Create Account
            </button>
          </div>
          <div>
            already have account?
            <button type="button" onClick={switchToLogin} className="text-decoration-underline bg-white text-primary border-0">
              Sign in
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
