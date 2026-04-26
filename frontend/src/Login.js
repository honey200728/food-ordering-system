import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./App.css";

function Login() {
  const [user, setUser] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const login = () => {
    if (!user.username || !user.password) {
      alert("Enter details");
      return;
    }
    alert("Login successful");
    navigate("/home");
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>🍔 Foodies Login</h2>

        <input
          placeholder="Username"
          onChange={(e) =>
            setUser({ ...user, username: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setUser({ ...user, password: e.target.value })
          }
        />

        <button onClick={login}>Login</button>

        <p>
          New user? <Link to="/signup">Signup</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;