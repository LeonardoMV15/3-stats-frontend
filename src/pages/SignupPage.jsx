import {  useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../style/SignupPage.css";



function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  const navigate = useNavigate();

  const handleEmail = (e) => setEmail(e.target.value);
  const handlePassword = (e) => setPassword(e.target.value);
  const handleUsername = (e) => setUsername(e.target.value);

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    // Create an object representing the request body
    const requestBody = { email, password, username };

    // Make an axios request to the API
    // If POST request is successful redirect to login page
    // If the request resolves with an error, set the error message in the state
    axios
      .post(`${import.meta.env.VITE_API_URL}/api/auth/signup`, requestBody)
      .then(() => {
        navigate("/login");
      })
      .catch((error) => {
console.log(error)      });
  };

  return (
    <div className="auth-page">
      <header className="auth-page__intro">
        <p>Start your story</p>
        <h1>Create your account</h1>
        <span>Save your results and follow your improvement.</span>
      </header>
      <form
        onSubmit={handleSignupSubmit}
        className="auth-form"
      >
        <h2>
          Sign Up
        </h2>

        <label htmlFor="email">
          Email
        </label>
        <input
          type="email"
          name="email"
          id="email"
          value={email}
          onChange={handleEmail}
          className="auth-form__input"
          autoComplete="off"
        />

        <label htmlFor="password">
          Password
        </label>
        <input
          type="password"
          name="password"
          id="password"
          value={password}
          onChange={handlePassword}
          className="auth-form__input"
          autoComplete="off"
        />

        <label htmlFor="name">
          Name
        </label>
        <input
          type="text"
          name="name"
          id="name"
          value={username}
          onChange={handleUsername}
          className="auth-form__input"
          autoComplete="off"
        />

        <button
          type="submit"
          className="auth-form__submit"
        >
          Create Account
        </button>
      </form>
      <div className="auth-page__footer">
        <p>
          Already have an account? <Link to={"/login"}>Login</Link>
        </p>
      </div>
    </div>
  );
}
export default Signup;
