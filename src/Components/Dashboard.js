import React from 'react'

const Dashboard = () => {

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <div>
      <h1>Welcome! you logged in successfully</h1>

      <button onClick={handleLogout} className="btn btn-danger mt-3">
        Logout
      </button>
    </div>
  )
}

export default Dashboard
