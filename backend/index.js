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

dotenv.config()
const app = express()

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())
const corsOptions ={
    origin:"http://localhost:5173",
    credentials: true,
}
app.use(cors(corsOptions));
// middlewares
app.use('/api/department',deptRoute);
app.use('/api/employee',empRoute);
app.use("/api/timeslot", timeSlotRoutes);
app.use("/api/leave", leaveRoute);
// admin middlewares
app.use('/api/admin',adminRoute)

const port = process.env.port 

app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
    DbConn()
})


