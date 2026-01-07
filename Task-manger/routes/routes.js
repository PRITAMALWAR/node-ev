

const express = require("express")
const router = express.Router()

const {
    createTask,
    getAllTask,
    getSingleTask,
    updataTask,
   deleteTask
} = require("../controller/TaskController")


router.post('/',createTask)
router.post('/',getAllTask)
router.post('/:id',getSingleTask)
router.post('/:id',updataTask)
router.post('/:id',deleteTask)


module.exports = router;