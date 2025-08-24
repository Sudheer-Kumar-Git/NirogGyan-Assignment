import React from "react";
import "./index.css";

const DoctorCard = ({ doctor, onClick }) => (
  <div className="doctor-card" onClick={onClick}>
    <img src={doctor.profileImage} alt={doctor.name} />
    <h3>{doctor.name}</h3>
    <p>{doctor.specialization}</p>
    <span className="availability">{doctor.availability}</span>
  </div>
);

export default DoctorCard;
