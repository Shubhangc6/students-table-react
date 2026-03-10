import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import "./App.css";

function App() {

  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    setTimeout(() => {

      const data = [
        { id: 1, name: "Rahul", email: "rahul@gmail.com", age: 21 },
        { id: 2, name: "Priya", email: "priya@gmail.com", age: 22 }
      ];

      setStudents(data);
      setLoading(false);

    }, 1000);

  }, []);

  const addStudent = (student) => {

    student.id = Date.now();
    setStudents([...students, student]);

  };

  const updateStudent = (updatedStudent) => {

    const updated = students.map((s) =>
      s.id === updatedStudent.id ? updatedStudent : s
    );

    setStudents(updated);
    setEditStudent(null);

  };

  const deleteStudent = (id) => {

    if (window.confirm("Are you sure you want to delete?")) {

      const filtered = students.filter((s) => s.id !== id);
      setStudents(filtered);

    }
  };

  const downloadExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(students);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array"
    });

    const data = new Blob([excelBuffer], {
      type: "application/octet-stream"
    });

    saveAs(data, "students.xlsx");

  };

  if (loading) {
    return <h2 className="loading">Loading Students...</h2>;
  }

  return (

    <div className="container">

      <h1>Students Management</h1>

      <button className="excel-btn" onClick={downloadExcel}>
        Download Excel
      </button>

      <StudentForm
        addStudent={addStudent}
        editStudent={editStudent}
        updateStudent={updateStudent}
      />

      <StudentTable
        students={students}
        deleteStudent={deleteStudent}
        setEditStudent={setEditStudent}
      />

    </div>

  );
}

export default App;