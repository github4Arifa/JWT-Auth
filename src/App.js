import { useState } from "react";
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

import Signup from './Components/Signup';
import Loginn from './Components/Loginn';
import Dashboard from './Components/Dashboard';

function App() {
  const [isSignup, setIsSignup] = useState(true);
  const [user, setUser] = useState(null);

  const token = localStorage.getItem("token");

  return (
    <div className="App">
      {token ? (
        <Dashboard />
      ) : isSignup ? (
        <Signup switchToLogin={() => setIsSignup(false)} />
      ) : (
        <Loginn setUser={setUser} />
      )}
    </div>
  );
}

export default App;
