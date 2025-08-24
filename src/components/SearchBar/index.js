import React from "react";
import "./index.css";

const SearchBar = ({ search, handleSearch }) => (
  <div className="search-bar">
    <input
      type="text"
      value={search}
      placeholder="Search doctors by name or specialization"
      onChange={handleSearch}
    />
  </div>
);

export default SearchBar;
