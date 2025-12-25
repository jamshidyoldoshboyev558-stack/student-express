let students = require("../Database/studentDB")


module.exports = {
    getHome: (req, res) => {
        res.send("<h1>Home page</h1>")
    },

    getAllStudents: (req, res) => {
        res.send(students)
    },
    getOneStudentId: (req, res) => {
        const idParam = req.params.studentID
        const response = students.find(student => student.id == idParam)
        res.send(response)
    },
    getCreateStudent: (req, res) => {
        const { name, age, group } = req.body
        let newStudent = {
            id: uuid.v4(),
            name,
            age,
            group

        }
        students.unshift(newStudent)
        res.send(newStudent)
    },
    getUpdateStudent: (req, res) => {
        const idParam = req.params.studentId
        const { name, age, group } = req.body
        let student = students.find(student => student.id == idParam)
        student.name = name || student.name
        student.age = age || student.age
        student.group = group || student.group
        res.send(student)
    },
    getDeleteStudent: (req, res) => {
        const idParam = req.params.studentId
        const { name, age, group } = req.body
        let student = students.find(student => student.id == idParam)
        student.name = name || student.name
        student.age = age || student.age
        student.group = group || student.group
        res.send(student)
    },
}
