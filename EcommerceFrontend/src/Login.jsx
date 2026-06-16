import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const senddetails = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://shopeasy-4bse.onrender.com/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username,
            password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem(
          "token",
          data.token
        );

        setSuccess(true);

        setTimeout(() => {
          navigate("/products");
        }, 2000);
      } else {
        setError(
          data.msg || "Login Failed"
        );
      }

    } catch (err) {
      console.log(err);

      setError(
        "Unable to connect to server"
      );
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="success-container">
        <h1>✅ Login Successful</h1>

        <p>
          Welcome back <b>{username}</b>!
        </p>

        <p>
          Redirecting to products...
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={senddetails}>
      <h1>Login</h1>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) =>
          setUsername(e.target.value)
        }
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      {error && (
        <p className="error-message">
          ❌ {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
      >
        {loading
          ? "⏳ Logging in..."
          : "Login"}
      </button>
    </form>
  );
}

export default Login;