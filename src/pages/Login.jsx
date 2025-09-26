import "./styles/RegisterForm.css";
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [values, setValues] = useState({
    email: "",
    password: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [valid, setValid] = useState(false);
  const [error, setError] = useState(""); // Stato per gestire errori
  const navigate = useNavigate();

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setValues((prevValues) => ({
      ...prevValues,
      [name]: value
    }));


    if (valid || error) {
      setValid(false);
      setError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true); // Sposta il setSubmitted all'inizio per gestire il feedback
    setError(""); // Reset dell'errore ad ogni submit

    if (values.email && values.password) {
      try {
        const response = await fetch('http://localhost:5000/api/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(values),
        });

        if (response.ok) {
          const data = await response.json();
          localStorage.setItem('token', data.token);
          setValid(true);
          navigate('/'); // Redireziona alla Home
        } else {
          const errorMessage = await response.text(); // Ottieni il messaggio di errore dal server
          setError(errorMessage || 'Login failed. Please check your credentials.'); 
        }
      } catch (error) {
        setError('Server error. Please try again later.'); // Messaggio di errore server
      }
    }
  };

  return (
    <div className="form-container">
      <form className="login-form" onSubmit={handleSubmit}>
        {submitted && valid && (
          <div className="success-message">
            <h3>Login successful!</h3>
          </div>
        )}
        {error && <div className="error-message">{error}</div>} {}

        <input
          className="form-field"
          type="email"
          placeholder="Email"
          name="email"
          value={values.email}
          onChange={handleInputChange}
          required
        />

        <input
          className="form-field"
          type="password"
          placeholder="Password"
          name="password"
          value={values.password}
          onChange={handleInputChange}
          required
        />

        <button className="form-field" type="submit">
          Login
        </button>
      </form>

      <div className="register-link">
        <p>Non hai un account? <Link to="/register" onClick={() => console.log('Navigating to register')}>Registrati qui</Link></p>
      </div>
    </div>
  );
}
