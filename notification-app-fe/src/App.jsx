import { useState } from "react";

function App() {
  const [student, setStudent] = useState({
    name: "",
    rollNo: "",
    department: "",
    marks: "",
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Student Evaluation Submitted Successfully!");

    console.log(student);

    setStudent({
      name: "",
      rollNo: "",
      department: "",
      marks: "",
    });
  };

  return (
    <div style={{ maxWidth: "500px", margin: "40px auto", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>Student Evaluation</h1>

      <form onSubmit={handleSubmit}>
        <label>Student Name</label>
        <br />
        <input
          type="text"
          name="name"
          value={student.name}
          onChange={handleChange}
          placeholder="Enter student name"
          required
        />
        <br /><br />

        <label>Roll Number</label>
        <br />
        <input
          type="text"
          name="rollNo"
          value={student.rollNo}
          onChange={handleChange}
          placeholder="Enter roll number"
          required
        />
        <br /><br />

        <label>Department</label>
        <br />
        <input
          type="text"
          name="department"
          value={student.department}
          onChange={handleChange}
          placeholder="Enter department"
          required
        />
        <br /><br />

        <label>Marks</label>
        <br />
        <input
          type="number"
          name="marks"
          value={student.marks}
          onChange={handleChange}
          placeholder="Enter marks"
          required
        />
        <br /><br />

        <button type="submit">Submit Evaluation</button>
      </form>
    </div>
  );
}

export default App;