const router  = require("express").Router()
const studentcontroller = require("../controllers/studentcontroller")

router.get("/", studentcontroller.getHome())
router.get("/students/all", studentcontroller.getAllStudents())
router.get("/students/:studentId", studentcontroller.getOneStudent())
router.post("/students/one", studentcontroller.postOneStudent())
router.put("/students/:studenId", studentcontroller.putOneStudent())
router.delete("/students/:studentId", studentcontroller.deleteOneStudent())



module.exports = router
