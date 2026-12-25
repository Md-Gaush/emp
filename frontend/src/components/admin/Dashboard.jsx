import React from 'react'
import { Card, CardContent } from '../ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { Button } from '../ui/button'
import { FaUser } from "react-icons/fa";
import { FcDepartment } from "react-icons/fc";
import { MdDateRange } from "react-icons/md";
import { useSelector } from 'react-redux';
import TodayAttendanceTable from './TodayAttendanceTable';
import useGetTodayAttendance from '@/Hooks/useGetTodayAttendance';


const Dashboard = () => {
  useGetTodayAttendance()
  const {departments} = useSelector((store)=>store.department)
  const {attendance} = useSelector((store)=>store.Attendance);
  const {employees }  = useSelector((store)=>store.employee)
  const {slots} = useSelector((store)=>store.slot)

  return (
    <div className='flex flex-col space-y-3'>
       <h1 className="text-2xl font-semibold mx-5 !bg-gradient-to-r from-blue-500 to-red-600 bg-clip-text text-transparent">
  Dashboard
        </h1>
    <div className='grid sm:grid-cols-1 sm:space-y-3 md:grid-cols-3 gap-4'>
      {/* employees */}
       <Card >
        <CardContent className=''>
            <div className='flex items-center justify-between'>
             <div className='h-15 w-15 rounded-full bg-blue-300 flex items-center justify-center'>
             <FaUser className='text-4xl' />
             </div>
              <div className="flex flex-col items-end justify-center gap-1">
           <h1 className="text-sm font-semibold">Total : {employees?.length}</h1>
           <h1 className="text-sm font-semibold">persent : {attendance.length}</h1>
            <div>
              <h1 className="bg-blue-500 text-white text-xs px-3 py-1 rounded-md w-fit cursor-pointer">
                        Employees
             </h1>
             </div>
           </div>      
          </div>
        </CardContent>

       </Card>
      
      {/* Departments */}
       <Card>
        <CardContent>
            <div className='flex items-center justify-between'>
             <div className='h-15 w-15 rounded-full bg-green-300 flex items-center justify-center'>
             <FcDepartment className='text-4xl'/>
             </div>
              <div className="flex flex-col items-end justify-center gap-1">
           <h1 className="text-sm font-semibold">Total: {departments.length}</h1>

            <div>
              <h1 className="bg-green-500 text-white text-xs px-3 py-1 rounded-md w-fit cursor-pointer">
              Departments
             </h1>
             </div>
           </div>      
          </div>
        </CardContent>
       </Card>

     {/* Shift */}
       <Card>
        <CardContent>
            <div className='flex items-center justify-between'>
             <div className='h-15 w-15 rounded-full bg-gray-400 flex items-center justify-center'>
             <MdDateRange  className='text-4xl'/>
             </div>
              <div className="flex flex-col items-end justify-center gap-1">
           <h1 className="text-sm font-semibold">Total: {slots?.length}</h1>

            <div >
              <h1 className="bg-gray-500 text-white text-xs px-3 py-1 rounded-md w-fit cursor-pointer ">
                        Shift
             </h1>
             </div>
           </div>      
          </div>
        </CardContent>
       </Card>
    </div>
    <div>
      <TodayAttendanceTable/>
    </div>
 
    </div>
  )
}

export default Dashboard