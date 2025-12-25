const express = require("express");
const app = express();
const uuid = require("uuid")
const dotevn= require("dotevn")
const path = require ("path")




dotevn.config()
const PORT = process.env.PORT || 3000;
app.use(express.json())


let students = [
  {
    id: 1,
    name: "Sardor",
    age: 16,
    group: "06-25"
  },
  {
    id: 2,
    name: "Sarvar",
    age: 16,
    group: "06-25"
  },
  {
    id: 3,
    name: "Diyor",
    age: 14,
    group: "06-25"
  },
  {
    id: 4,
    name: "Xurshid",
    age: 14,
    group: "06-25"
  },
];


// home page
app.get("/", (req, res) => {
  res.send("Home, Page!");
});


// Get all students
app.get("/students", (req, res) => {
  res.send(students);
});

// Get student by ID
app.get("/students/:studentID", (req, res) => {
  const studentId = parseInt(req.params.studentID);
  const student = students.find(s => s.id === studentId);
});
//get one studentn by id
app.get("/students/:studentID", (req, res) => {
  const idParam = req.params.studentID
  const response = students.find(student => student.id == idParam)
  res.send(response)

})
//create student
app.post("/students", (req, res) => {
  const { name, age, group } = req.body
  let newstudent = {
    id: uuid.v4(),
    name,
    age,
    group

  }

  students.unshift(newstudent)
  res.send(newstudent)
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});