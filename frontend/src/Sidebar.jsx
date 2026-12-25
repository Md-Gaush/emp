import React from 'react'
import { MdOutlineDashboard } from "react-icons/md";
import { LuUsersRound } from "react-icons/lu";
import { CgHomeScreen } from "react-icons/cg";
import { MdOutlineDateRange } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { TbReportMedical } from "react-icons/tb";
import { NavLink, useNavigate } from 'react-router-dom';
import { FcLeave } from "react-icons/fc";


const Sidebar = () => {
  const navigate = useNavigate()
  return (
    <div className='flex flex-col  space-y-2 mt-2  mx-2'>

    
     <NavLink to='/admin'
     end
      className={({isActive})=>`flex items-center justify-start gap-2 h-12 w-full cursor-pointer rounded-xl transition-all ${isActive ? "bg-blue-700 text-white" :"bg-blue-300 hover:bg-blue-600"}`}
    >
   <MdOutlineDashboard  className='text-2xl ml-5'/>
   <p>Dashboard</p>
    </NavLink>

    
    <NavLink to='employees'
      className={({isActive})=>`flex items-center justify-start gap-2 h-12 w-full cursor-pointer rounded-xl transition-all ${isActive ? "bg-blue-700 text-white" :"bg-blue-300 hover:bg-blue-600"}`}
    >
    <LuUsersRound   className='text-2xl ml-5'/>
    <p>Employees</p>
    </NavLink>
    

     <NavLink to='department'
      className={({isActive})=>`flex items-center justify-start gap-2 h-12 w-full rounded-xl cursor-pointer transition-all ${isActive ? "bg-blue-700 text-white ":"bg-blue-300 hover:bg-blue-600"}`}
     >
     <CgHomeScreen  className='text-2xl ml-5'/>
     <p>Departments</p>
     </NavLink>
    
     <NavLink to='shift'
     className={({isActive})=>`flex items-center justify-start gap-2 rounded-xl cursor-pointer h-12 w-full transition-all ${isActive ? "bg-blue-700 text-white":"bg-blue-300 hover:bg-blue-600"}`}
     >
        <MdOutlineDateRange  className='text-2xl ml-5'/>
        <p>Shift</p>
     </NavLink>

     {/* <div className='flex items-center justify-start gap-2 bg-blue-300 h-12 w-full rounded-xl cursor-pointer hover:bg-blue-600 transition-all'>
     <FaLocationDot  className='text-2xl ml-5'/>
      <p>Location</p>
     </div> */}

    
     <NavLink to='report' 
      className={({isActive})=>`flex items-center justify-start gap-2 rounded-xl cursor-pointer h-12 w-full ${isActive ? "bg-blue-700 text-white" : "bg-blue-300 hover:bg-blue-600"} `}
     >
     <FcLeave  className='text-2xl ml-5'/>
     <p>Leave</p>
     </NavLink>

    
     <NavLink to='attendance'
      className={({isActive})=>`flex items-center justify-start gap-2  h-12 w-full rounded-xl cursor-pointer  transition-all ${isActive ? 'bg-blue-700 text-white':"bg-blue-300 hover:bg-blue-600"}`}
     >
     <TbReportMedical  className='text-2xl ml-5'/>
     <p>Attendance</p>
     </NavLink>

    </div>
  )
}

export default Sidebar