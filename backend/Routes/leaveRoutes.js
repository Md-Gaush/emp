import express from 'express'
import { isAuthentication } from '../middleware/isAuthentication.js';
import { cancelLeave, createLeave, getAllLeaves, getMyLeaves, leaveDate, updateLeaveStatus } from '../Controllers/LeaveController.js';
const router = express();


router.post("/create",isAuthentication,createLeave)
router.get("/myleave",isAuthentication,getMyLeaves)
router.put("/cancel/:id",isAuthentication,cancelLeave)
router.get("/allLeaves",getAllLeaves)
router.put("/status/:id",updateLeaveStatus)
router.get('/leave-date',isAuthentication,leaveDate)

export default router;