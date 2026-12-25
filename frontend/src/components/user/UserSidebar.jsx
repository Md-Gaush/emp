import React from "react";
import { MdOutlineDashboard } from "react-icons/md";
import { MdOutlineCalendarMonth } from "react-icons/md";
import { GoReport } from "react-icons/go";
import { NavLink, useNavigate } from "react-router-dom";

const UserSidebar = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col space-y-3 mt-2 mx-2">
    

      <NavLink
        to="/user"
        end
        className={({ isActive }) =>
          `flex items-center justify-start gap-2 h-12 w-full cursor-pointer rounded-xl transition-all ${
            isActive
              ? "bg-blue-700 text-white"
              : "bg-blue-300 hover:bg-blue-600"
          }`
        }
      >
        <MdOutlineDashboard className="text-2xl ml-5" />
        <p>Home</p>
      </NavLink>


      <NavLink
        to="work"
        className={({ isActive }) =>
          `flex items-center justify-start gap-2 h-12 w-full cursor-pointer rounded-xl transition-all ${
            isActive
              ? "bg-blue-700 text-white"
              : "bg-blue-300 hover:bg-blue-600"
          }`
        }
      >
        <MdOutlineCalendarMonth className="text-2xl ml-5" />
        <p>Monthly Work</p>
      </NavLink>


      <NavLink
        to="apply"
        className={({ isActive }) =>
          `flex items-center justify-start gap-2 h-12 w-full cursor-pointer rounded-xl transition-all ${
            isActive
              ? "bg-blue-700 text-white"
              : "bg-blue-300 hover:bg-blue-600"
          }`
        }
      >
        <GoReport className="text-2xl ml-5" />
        <p>Apply For Leave</p>
      </NavLink>

      <NavLink
        to="leave"
        className={({ isActive }) =>
          `flex items-center justify-start gap-2 h-12 w-full cursor-pointer rounded-xl transition-all ${
            isActive
              ? "bg-blue-700 text-white"
              : "bg-blue-300 hover:bg-blue-600"
          }`
        }
      >
        <GoReport className="text-2xl ml-5" />
        <p>My Leave</p>
      </NavLink>
    </div>
  );
};

export default UserSidebar;
