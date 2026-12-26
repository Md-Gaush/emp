import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { DbConn } from './utilities/db.js'
import deptRoute from './Routes/deptRoutes.js'
import empRoute from './Routes/empRoutes.js'
import timeSlotRoutes from "./Routes/timeSlotRoutes.js";
import adminRoute from './Routes/admin/AdminRoute.js'
import leaveRoute from './Routes/leaveRoutes.js'
import attendanceRoute from './Routes/attendanceRouter.js'
import salaryRoute from "./Routes/salaryRouter.js"

dotenv.config()
const app = express()

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())
const corsOptions ={
    origin:["http://localhost:5173","https://employee-management-plum-delta.vercel.app"],
    credentials: true,
}
app.use(cors(corsOptions));
// middlewares
app.use('/api/department',deptRoute);
app.use('/api/employee',empRoute);
app.use("/api/timeslot", timeSlotRoutes);
app.use("/api/leave", leaveRoute);
app.use("/api/attendance",  attendanceRoute );
app.use("/api/salary",salaryRoute)

// admin middlewares
app.use('/api/admin',adminRoute)

app.use("/",(req,res)=>{
    res.send("Backend server is ready")
})

const port = process.env.port || 8080 

app.listen(port,()=>{
    DbConn()
    console.log(`server is running on port ${port}`)
  
})


