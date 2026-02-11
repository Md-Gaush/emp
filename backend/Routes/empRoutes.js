import express from "express"
import { createEmp, deletedEmployee, getAllEmployee, getSingleEmployee, loginEmp, logout, updateEmployee, updateProfile } from "../Controllers/EmpController.js";
import { uploadEmployeeFiles, uploadEmployeePhoto } from "../utilities/multer.js";
import { isAuthentication } from "../middleware/isAuthentication.js";
const router = express.Router()


router.post('/createEmp',uploadEmployeeFiles,createEmp)
router.get('/getAllEmployee',getAllEmployee)
router.get('/getSingleEmployee/:id',getSingleEmployee)
router.put('/update/:id',uploadEmployeeFiles,updateEmployee)
router.delete('/delete/:id',uploadEmployeeFiles,deletedEmployee)

// login employee
router.post("/employee/login", loginEmp)
router.get('/employee/logout',logout)
router.put('/employee/update',isAuthentication,uploadEmployeePhoto,updateProfile)

export default router; 