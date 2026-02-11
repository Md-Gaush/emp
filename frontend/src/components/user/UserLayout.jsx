import React from 'react'
import UserNavbar from './UserNavbar'
import UserSidebar from './UserSidebar'
import { Outlet } from 'react-router-dom'

export const UserLayout = () => {
  return (
    <div className="min-h-screen flex flex-col ">
    {/* Navbar */}
    <div className="h-14 shrink-0 border-b sticky top-0 z-50 bg-white">
     <UserNavbar />
   </div>

    {/* Body */}
    <div className="flex flex-1">
     {/* Sidebar */}
     <div className="w-[20%] shrink-0 border-r bg-gray-100 sticky top-14 h-full overflow-hidden">
       <UserSidebar />
     </div>

     {/* Main Content */}
     <div className="flex-1 overflow-y-auto bg-gray-300">
       <div className="p-4">
         <Outlet />
       </div>
     </div>
   </div>

 </div>
  )
}
