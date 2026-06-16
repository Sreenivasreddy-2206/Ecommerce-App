import { useState } from "react";
import { z } from "zod";

let userschema = z
  .string()
  .min(6, "Username must be at least 6 characters")
  .max(16, "Maximum 16 characters");

let passwordschema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(16, "Maximum 16 characters");

let emailschema = z
  .string()
  .email("Invalid Email");

let roleschema = z
  .string()
  .min(1, "Please select a role");

function validate(schema, value) {
  if (!value) return "";

  let result = schema.safeParse(value);

  if (result.success) return "";

  return result.error.issues[0].message;
}

function Register() {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const [email, setemail] = useState("");
  const [role, setrole] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const senddetails = async (event) => {
    event.preventDefault();

    if (
      validate(userschema, username) ||
      validate(passwordschema, password) ||
      validate(emailschema, email) ||
      validate(roleschema, role)
    ) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:3000/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username,
            password,
            email,
            role,
          }),
        }
      );

      const data = await response.json();

      console.log("Status:", response.status);
      console.log("Response:", data);

      if (response.ok) {
        localStorage.setItem("token", data.token);
        setSuccess(true);
      } else {
        console.log("Registration Failed");
      }

    } catch (err) {
      console.log("Frontend Error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="success-container">
        <h1>✅ Registration Successful</h1>

        <p>
          Welcome <b>{username}</b>!
        </p>

        <p>
          Your account has been created successfully.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={senddetails}>
      <h1>Register</h1>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) =>
          setusername(e.target.value)
        }
      />
      <p>{validate(userschema, username)}</p>

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setpassword(e.target.value)
        }
      />
      <p>{validate(passwordschema, password)}</p>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) =>
          setemail(e.target.value)
        }
      />
      <p>{validate(emailschema, email)}</p>

      <select
        value={role}
        onChange={(e) =>
          setrole(e.target.value)
        }
      >
        <option value="">
          Select Role
        </option>

        <option value="buyer">
          Buyer
        </option>

        <option value="seller">
          Seller
        </option>
      </select>

      <p>{validate(roleschema, role)}</p>

      <button
        type="submit"
        disabled={loading}
      >
        {loading
          ? "⏳ Registering..."
          : "Register"}
      </button>
    </form>
  );
}

export default Register;