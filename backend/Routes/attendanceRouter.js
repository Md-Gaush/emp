import express from 'express'
import { endAttendance, getAttendanceByDate, getEmployeeAttendanceByDate, getTodayAttendance, getTodayAttendanceForAdmin, startAttendance } from '../Controllers/AttendanceController.js';
import { isAuthentication } from '../middleware/isAuthentication.js';


const router  = express.Router()

router.post('/start',isAuthentication,startAttendance)
router.post('/end',isAuthentication,endAttendance)
router.get("/today/attendance",isAuthentication,getTodayAttendance)
router.get('/emp-attendance',isAuthentication,getEmployeeAttendanceByDate)

//admin for attendance today
router.get("/attendance/today",getTodayAttendanceForAdmin)
router.get('/attendance',getAttendanceByDate)

export default router;