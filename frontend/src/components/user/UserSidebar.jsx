import React from 'react'
import { MdOutlineDashboard } from 'react-icons/md'
import { MdOutlineCalendarMonth } from "react-icons/md";
import { GoReport } from "react-icons/go";
import { useNavigate } from 'react-router-dom';

const UserSidebar = () => {
  const navigate = useNavigate()
  return (
    <div className='flex flex-col space-y-3 mt-2'>
     <div className='flex items-center justify-start  gap-2 bg-blue-300 h-12 w-full rounded-xl cursor-pointer  hover:bg-blue-600 transition-all' onClick={()=>navigate('/user')} >
     <MdOutlineDashboard  className='text-2xl ml-5'/>
      <p>Home</p>
     </div>
     <div className='flex items-center justify-start  gap-2 bg-blue-300 h-12 w-full rounded-xl cursor-pointer  hover:bg-blue-600 transition-all' onClick={()=>navigate('work')} >
     <MdOutlineCalendarMonth className='text-2xl ml-5'/>
      <p>Monthly Work</p>
     </div>
     <div className='flex items-center justify-start  gap-2 bg-blue-300 h-12 w-full rounded-xl cursor-pointer  hover:bg-blue-600 transition-all' onClick={()=>navigate("apply")}>
     <GoReport  className='text-2xl ml-5'/>
      <p>Apply For Leave</p>
     </div>
     <div className='flex items-center justify-start  gap-2 bg-blue-300 h-12 w-full rounded-xl cursor-pointer  hover:bg-blue-600 transition-all' onClick={()=>navigate("leave")}>
     <GoReport  className='text-2xl ml-5'/>
      <p>My Leave</p>
     </div>
    </div>
  )
}

export default UserSidebar
