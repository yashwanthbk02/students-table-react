import { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function App() {

  const [students, setStudents] = useState([
    { id: 1, name: "ram", email: "ram@gmail.com", age: 21 },
    { id: 2, name: "shyam", email: "shyam@gmail.com", age: 22 }
  ]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Simulated Loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  // Add or Update Student
  const addStudent = () => {

    if (!name || !email || !age) {
      alert("Please fill all fields")
      return
    }

    const emailRegex = /\S+@\S+\.\S+/;

    if (!emailRegex.test(email)) {
      alert("Enter valid email")
      return
    }

    if (editId) {

      const updatedStudents = students.map(student =>
        student.id === editId
          ? { ...student, name, email, age }
          : student
      )

      setStudents(updatedStudents)
      setEditId(null)

    } else {

      const newStudent = {
        id: Date.now(),
        name,
        email,
        age
      }

      setStudents([...students, newStudent])
    }

    // Reset form
    setName("")
    setEmail("")
    setAge("")
    setSearch("")   // prevents search filter hiding new student
  }

  // Delete Student
  const deleteStudent = (id) => {

    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter(student => student.id !== id))
    }

  }

  // Edit Student
  const editStudent = (student) => {

    setName(student.name)
    setEmail(student.email)
    setAge(student.age)

    setEditId(student.id)

  }

  // Excel Download
  const downloadExcel = () => {

    const worksheet = XLSX.utils.json_to_sheet(filteredStudents)

    const workbook = XLSX.utils.book_new()

    XLSX.utils.book_append_sheet(workbook, worksheet, "Students")

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array"
    })

    const blob = new Blob([excelBuffer])

    saveAs(blob, "students.xlsx")

  }

  // Loading Screen
  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h2>Loading students...</h2>
      </div>
    )
  }

  // Filtered students for search
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>

      <h1>Students Table</h1>

      <h3>Add Student</h3>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <button onClick={addStudent}>
        {editId ? "Update" : "Add"}
      </button>

      <br /><br />

      <h3>Search Student</h3>

      <input
        placeholder="Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br /><br />

      <button onClick={downloadExcel}>
        Download Excel
      </button>

      <br /><br />

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {filteredStudents.map((student) => (

            <tr key={student.id}>

              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.age}</td>

              <td>

                <button onClick={() => editStudent(student)}>
                  Edit
                </button>

                <button onClick={() => deleteStudent(student.id)}>
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  )
}

export default App;