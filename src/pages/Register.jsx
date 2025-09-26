import "./styles/RegisterForm.css";
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom"; 

export default function Register() {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    telefono: ""
  });

  useEffect(() => {
    
    setValues({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      telefono: ""
    });
    setSubmitted(false);
    setValid(false);
    setErrorMessage('');
  }, []);

  const handleInputChange = (event) => {
    event.preventDefault();
    const { name, value } = event.target;
    setValues((prevValues) => ({
      ...prevValues,
      [name]: value
    }));
  };

  const [submitted, setSubmitted] = useState(false);
  const [valid, setValid] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (values.firstName && values.lastName && values.email && values.password && values.telefono) {
      try {
        const response = await fetch('http://localhost:5000/api/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(values),
        });

        const data = await response.json();
        if (response.ok) {
          setValid(true);
        } else {
          setErrorMessage(data.error || 'Something went wrong');
        }
      } catch (error) {
        setErrorMessage('Server error');
      }
      setSubmitted(true);
    }
  };

  return (
    <div className="form-container">
      <form className="register-form" onSubmit={handleSubmit}>
        {submitted && valid && (
          <div className="success-message">
            <h3>Welcome {values.firstName}!</h3>
            <div>Your registration was successful!</div>
            <div><Link to="/">Vai alla Home!</Link></div>
          </div>
        )}
        {errorMessage && <div className="error-message">{errorMessage}</div>}
        {!valid && (
          <>
            <input
              className="form-field"
              type="text"
              placeholder="First Name"
              name="firstName"
              value={values.firstName}
              onChange={handleInputChange}
            />
            <input
              className="form-field"
              type="text"
              placeholder="Last Name"
              name="lastName"
              value={values.lastName}
              onChange={handleInputChange}
            />
            <input
              className="form-field"
              type="email"
              placeholder="Email"
              name="email"
              value={values.email}
              onChange={handleInputChange}
            />
            <input
              className="form-field"
              type="password"
              placeholder="Password"
              name="password"
              value={values.password}
              onChange={handleInputChange}
            />
            <input
              className="form-field"
              type="tel"
              placeholder="Telefono" 
              name="telefono" 
              value={values.telefono} 
              onChange={handleInputChange}
            />
            <button className="form-field" type="submit">
              Register
            </button>
          </>
        )}
      </form>
    </div>
  );
}
