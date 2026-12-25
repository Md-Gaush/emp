import express from 'express'
import { getMonthlySalary, getMonthlySalaryForUser } from '../Controllers/salaryController.js';
import { isAuthentication } from '../middleware/isAuthentication.js';
const router = express();

router.get('/monthly/:id',getMonthlySalary)
router.get('/monthly',isAuthentication,getMonthlySalaryForUser)

export default router;