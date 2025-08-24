import React, { useState } from "react";
import doctorsData from "./data/doctors.json";
import DoctorCard from "./components/DoctorCard";
import DoctorProfile from "./components/DoctorProfile";
import AppointmentForm from "./components/AppointmentForm";
import SearchBar from "./components/SearchBar";

const App = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [booking, setBooking] = useState(false);
  const [search, setSearch] = useState("");

  const handleSearch = (e) => setSearch(e.target.value);

  const filteredDoctors = doctorsData.filter(
    (doc) =>
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>Healthcare Appointment Booking</h1>
      {selectedDoctor ? (
        booking ? (
          <AppointmentForm
            doctor={selectedDoctor}
            goBack={() => setBooking(false)}
            goHome={() => {
              setSelectedDoctor(null);
              setBooking(false);
            }}
          />
        ) : (
          <DoctorProfile
            doctor={selectedDoctor}
            onBook={() => setBooking(true)}
            onBack={() => setSelectedDoctor(null)}
          />
        )
      ) : (
        <>
          <SearchBar search={search} handleSearch={handleSearch} />
          <div className="doctor-list">
            {filteredDoctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                onClick={() => setSelectedDoctor(doctor)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default App;
