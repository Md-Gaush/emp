import React from 'react'
import { MdOutlineDashboard } from "react-icons/md";
import { LuUsersRound } from "react-icons/lu";
import { CgHomeScreen } from "react-icons/cg";
import { MdOutlineDateRange } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { TbReportMedical } from "react-icons/tb";
import { useNavigate } from 'react-router-dom';


const Sidebar = () => {
  const navigate = useNavigate()
  return (
    <div className='flex flex-col  space-y-2 mt-2 '>
     <div className='flex items-center justify-start  gap-2 bg-blue-300 h-12 w-full rounded-xl cursor-pointer  hover:bg-blue-600 transition-all' onClick={() => navigate('/admin')}>
     <MdOutlineDashboard  className='text-2xl ml-5'/>
      <p>Dashboard</p>
     </div>

     <div className='flex items-center justify-strat gap-2 bg-blue-300 h-12 w-full rounded-xl cursor-pointer hover:bg-blue-600 transition-all ' onClick={() => navigate('employees')}>
     <LuUsersRound   className='text-2xl ml-5'/>
      <p>Employees</p>
     </div>

     <div className='flex items-center justify-start gap-2 bg-blue-300 h-12 w-full rounded-xl cursor-pointer hover:bg-blue-600 transition-all' onClick={() => navigate('department')}>
     <CgHomeScreen  className='text-2xl ml-5'/>
      <p>Departments</p>
     </div>

     <div className='flex items-center justify-start gap-2 bg-blue-300 h-12 w-full rounded-xl cursor-pointer hover:bg-blue-600 transition-all' onClick={() => navigate('shift')}>
     <MdOutlineDateRange  className='text-2xl ml-5'/>
      <p>Shift</p>
     </div>

     {/* <div className='flex items-center justify-start gap-2 bg-blue-300 h-12 w-full rounded-xl cursor-pointer hover:bg-blue-600 transition-all'>
     <FaLocationDot  className='text-2xl ml-5'/>
      <p>Location</p>
     </div> */}

     <div className='flex items-center justify-start gap-2 bg-blue-300 h-12 w-full rounded-xl cursor-pointer hover:bg-blue-600 transition-all' onClick={()=>navigate('report')}>
     <TbReportMedical  className='text-2xl ml-5'/>
      <p>Report</p>
     </div>


    </div>
  )
}

export default Sidebar