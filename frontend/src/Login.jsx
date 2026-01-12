import { useState } from "react";
import api from "./api";
import "./Login.css";

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const url = isRegister ? "/auth/register" : "/auth/login";
      const res = await api.post(url, { email, password });

      if (!isRegister) {
        localStorage.setItem("token", res.data.token);
        setUser(res.data.user);
      } else {
        setIsRegister(false);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>{isRegister ? "Register" : "Login"}</h2>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        <p className="switch">
          {isRegister ? (
            <>
              Already a user?{" "}
              <span onClick={() => setIsRegister(false)}>
                Login
              </span>
            </>
          ) : (
            <>
              New user?{" "}
              <span onClick={() => setIsRegister(true)}>
                Register
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
