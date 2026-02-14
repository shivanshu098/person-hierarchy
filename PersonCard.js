import React from "react";
import "./PersonCard.css";

function PersonCard({ person, role }) {
  return (
    <div className="card">
      <h2>
        {person.name} ({role})
      </h2>

      <p>Age: {person.age}</p>

      <p className="intro">{person.introduce()}</p>

      {person.major && <p>Major: {person.major}</p>}
      {person.subject && <p>Teaching: {person.subject}</p>}
    </div>
  );
}

export default PersonCard;
