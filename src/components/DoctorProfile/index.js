import React from "react";
import "./index.css";

const DoctorProfile = ({ doctor, onBook, onBack }) => (
  <div className="doctor-profile">
    <button onClick={onBack}>Back</button>
    <img src={doctor.profileImage} alt={doctor.name} />
    <h2>{doctor.name}</h2>
    <p>
      <strong>Specialization:</strong> {doctor.specialization}
    </p>
    <p>
      <strong>Availability:</strong> {doctor.availability}
    </p>
    <button onClick={onBook}>Book Appointment</button>
  </div>
);

export default DoctorProfile;
