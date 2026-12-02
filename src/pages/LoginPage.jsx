import { useState, useContext } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/auth.context";
import "../style/LoginPage.css";



function LoginPage(){

const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const { storeToken, authenticateUser } = useContext(AuthContext);

  const handleEmail = (e) => setEmail(e.target.value);
  const handlePassword = (e) => setPassword(e.target.value);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const requestBody = { email, password };

    axios
      .post(`${import.meta.env.VITE_API_URL}/api/auth/login`, requestBody)
      .then((response) => {
        console.log("JWT token", response.data.authToken);

        storeToken(response.data.authToken);
        authenticateUser();
        navigate("/progress");
      })
      .catch((error) => {
        console.log(error)
      });
  };

    return(
        <div className="auth-page">
            <header className="auth-page__intro">
              <p>Welcome back</p>
              <h1>Login into your account</h1>
              <span>Sign in to check your results and progress.</span>
            </header>
           <form
        onSubmit={handleLoginSubmit}
        className="auth-form"
      >
        <h2>Login</h2>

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

        <button
          type="submit"
          className="auth-form__submit"
        >
          Log In
        </button>
      </form>

            <div className="auth-page__footer">
                <p>Don't have an account? <Link to={"/signup"}>Sign up</Link></p>
            </div>
        </div>
    )
}

export default LoginPage