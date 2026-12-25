import React, { useEffect } from "react"
import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"
import Sidebar from "./Sidebar"
import useGetAllDept from "./Hooks/UseGetAllDept"
import useGetAllEmployee from "./Hooks/useGetAllEmployee"
import useGetAllSlot from "./Hooks/useGetAllSlot"
import useGetTodayAttendance from "./Hooks/useGetTodayAttendance"
const Layout = () => {
  useGetAllDept()
  useGetAllEmployee()
  useGetAllSlot()
  useGetTodayAttendance()

  return (
    <div className="min-h-screen flex flex-col ">
       {/* Navbar */}
       <div className="h-14 shrink-0 border-b sticky top-0 z-50 bg-white">
        <Navbar />
      </div>

       {/* Body */}
       <div className="flex flex-1">
        {/* Sidebar */}
        <div className="w-[20%] shrink-0 border-r bg-gray-100 sticky top-14 h-full overflow-hidden">
          <Sidebar />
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

export default Layout