import express from 'express'
import { createDepartment, deleteDept, GetAllDepartment, getDepartmentById, updateDepartment } from '../Controllers/DeptController.js';

const router  = express.Router()

router.post('/createDept',createDepartment)
router.get('/getAllDept',GetAllDepartment)
router.put("/updateDept/:id", updateDepartment)
router.get("/getDept/:id", getDepartmentById )
router.delete("/deleteDept/:id", deleteDept)

export default router;