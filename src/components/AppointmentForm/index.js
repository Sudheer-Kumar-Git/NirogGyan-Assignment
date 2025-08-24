import React, { useState } from "react";
import "./index.css";

const AppointmentForm = ({ doctor, goBack, goHome }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    datetime: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="appointment-form">
      <button onClick={goBack}>Back</button>
      <h2>Book Appointment with {doctor.name}</h2>
      {submitted ? (
        <div className="confirmation">
          <p>Thank you, {formData.name}! Your appointment is confirmed.</p>
          <button onClick={goHome}>Go to Home</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Your Email"
            onChange={handleChange}
            required
          />
          <input
            name="datetime"
            type="datetime-local"
            onChange={handleChange}
            required
          />
          <button type="submit">Confirm Appointment</button>
        </form>
      )}
    </div>
  );
};

export default AppointmentForm;
