import React, { useState } from "react";

function StudentCrud() {

    const [students, setStudents] = useState([
        { id: 1, studentName: "John", rollNumber: "101", studentClass: "10A" },
        { id: 2, studentName: "David", rollNumber: "102", studentClass: "10B" },
        { id: 3, studentName: "William", rollNumber: "103", studentClass: "11A" }
    ]);

    const [studentName, setStudentName] = useState("");
    const [rollNumber, setRollNumber] = useState("");
    const [studentClass, setStudentClass] = useState("");

    const [editingId, setEditingId] = useState(null);

    const [editedStudentName, setEditedStudentName] = useState("");
    const [editedRollNumber, setEditedRollNumber] = useState("");
    const [editedStudentClass, setEditedStudentClass] = useState("");

    const [searchTerm, setSearchTerm] = useState("");

    const [filteredStudents, setFilteredStudents] = useState(students);



    const handleSubmit = (event) => {

        event.preventDefault();

        if (
            studentName.trim() === "" ||
            rollNumber.trim() === "" ||
            studentClass.trim() === ""
        ) {
            alert("All fields are required");
            return;
        }

        const rollExists = students.some(
            (student) => student.rollNumber === rollNumber
        );

        if (rollExists) {
            alert("Roll Number already exists");
            return;
        }

        const x = students.length + 1;

        const newStudent = {
            id: x,
            studentName: studentName,
            rollNumber: rollNumber,
            studentClass: studentClass
        };

        const updatedStudents = [...students, newStudent];

        setStudents(updatedStudents);
        setFilteredStudents(updatedStudents);

        setStudentName("");
        setRollNumber("");
        setStudentClass("");
    };



    const handleDelete = (id) => {

        const updatedStudents = students.filter(
            (student) => student.id !== id
        );

        setStudents(updatedStudents);
        setFilteredStudents(updatedStudents);
    };



    const handleEdit = (student) => {

        setEditingId(student.id);

        setEditedStudentName(student.studentName);
        setEditedRollNumber(student.rollNumber);
        setEditedStudentClass(student.studentClass);
    };



    const handleSave = () => {

        if (
            editedStudentName.trim() === "" ||
            editedRollNumber.trim() === "" ||
            editedStudentClass.trim() === ""
        ) {
            alert("All fields are required");
            return;
        }

        const rollExists = students.some(
            (student) =>
                student.rollNumber === editedRollNumber &&
                student.id !== editingId
        );

        if (rollExists) {
            alert("Roll Number already exists");
            return;
        }

        const updatedStudents = students.map((student) => {

            if (student.id === editingId) {

                return {
                    ...student,
                    studentName: editedStudentName,
                    rollNumber: editedRollNumber,
                    studentClass: editedStudentClass
                };
            }

            return student;
        });

        setStudents(updatedStudents);
        setFilteredStudents(updatedStudents);

        setEditingId(null);
    };



    const handleCancel = () => {

        setEditingId(null);

        setEditedStudentName("");
        setEditedRollNumber("");
        setEditedStudentClass("");
    };



    const handleSearch = (event) => {

        event.preventDefault();

        if (searchTerm.trim() === "") {
            setFilteredStudents(students);
            return;
        }

        const searchedStudents = students.filter((student) =>

            student.studentName
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
        );

        setFilteredStudents(searchedStudents);
    };



    return (

        <div className="container mt-4">

            <h2 className="text-center mb-4">
                Student List Management
            </h2>



            <form
                onSubmit={handleSubmit}
                className="card p-4 mb-4"
            >

                <label>Enter Student Name</label>

                <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="form-control mb-3"
                />



                <label>Enter Roll Number</label>

                <input
                    type="text"
                    value={rollNumber}
                    onChange={(e) => setRollNumber(e.target.value)}
                    className="form-control mb-3"
                />



                <label>Enter Class</label>

                <input
                    type="text"
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    className="form-control mb-3"
                />



                <button
                    className="btn btn-success"
                    type="submit"
                >
                    Add Student
                </button>

            </form>



            <form onSubmit={handleSearch}>

                <label className="mb-2">
                    Search Student:
                </label>

                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="form-control mb-4"
                    placeholder="Search by student name"
                />

                <button
                    className="btn btn-success"
                    type="submit"
                >
                    Search
                </button>

            </form>



            <table className="table table-bordered table-striped">

                <thead className="table-dark">

                    <tr>
                        <th>ID</th>
                        <th>Student Name</th>
                        <th>Roll Number</th>
                        <th>Class</th>
                        <th>Actions</th>
                    </tr>

                </thead>



                <tbody>

                    {filteredStudents.length === 0 ? (

                        <tr>
                            <td
                                colSpan="5"
                                className="text-center"
                            >
                                No students found
                            </td>
                        </tr>

                    ) : (

                        filteredStudents.map((student) => (

                            <tr key={student.id}>

                                <td>{student.id}</td>



                                <td>

                                    {editingId === student.id ? (

                                        <input
                                            type="text"
                                            value={editedStudentName}
                                            onChange={(e) =>
                                                setEditedStudentName(
                                                    e.target.value
                                                )
                                            }
                                        />

                                    ) : (

                                        student.studentName
                                    )}

                                </td>



                                <td>

                                    {editingId === student.id ? (

                                        <input
                                            type="text"
                                            value={editedRollNumber}
                                            onChange={(e) =>
                                                setEditedRollNumber(
                                                    e.target.value
                                                )
                                            }
                                        />

                                    ) : (

                                        student.rollNumber
                                    )}

                                </td>



                                <td>

                                    {editingId === student.id ? (

                                        <input
                                            type="text"
                                            value={editedStudentClass}
                                            onChange={(e) =>
                                                setEditedStudentClass(
                                                    e.target.value
                                                )
                                            }
                                        />

                                    ) : (

                                        student.studentClass
                                    )}

                                </td>



                                <td>

                                    {editingId === student.id ? (

                                        <>

                                            <button
                                                className="btn btn-primary me-2"
                                                onClick={handleSave}
                                            >
                                                Save
                                            </button>



                                            <button
                                                className="btn btn-secondary"
                                                onClick={handleCancel}
                                            >
                                                Cancel
                                            </button>

                                        </>

                                    ) : (

                                        <>

                                            <button
                                                className="btn btn-warning me-2"
                                                onClick={() =>
                                                    handleEdit(student)
                                                }
                                            >
                                                Edit
                                            </button>



                                            <button
                                                className="btn btn-danger"
                                                onClick={() =>
                                                    handleDelete(student.id)
                                                }
                                            >
                                                Delete
                                            </button>

                                        </>

                                    )}

                                </td>

                            </tr>
                        ))
                    )}

                </tbody>

            </table>

        </div>
    );
}

export default StudentCrud;