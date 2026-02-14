import React from "react";
import { Person, Student, Teacher } from "./models/Person";
import PersonCard from "./components/PersonCard";
import "./App.css";

function App() {
  const person = new Person("Alex Johnson", 30);
  const student = new Student("Emma Watson", 20, "Computer Science");
  const teacher = new Teacher("Dr. James Wilson", 45, "Mathematics");

  return (
    <div className="app">
      <h1>Person Class Hierarchy</h1>

      <PersonCard person={person} role="Person" />
      <PersonCard person={student} role="Student" />
      <PersonCard person={teacher} role="Teacher" />
    </div>
  );
}

export default App;
