import React, { useState } from 'react'

import { MdOutlineKeyboardBackspace } from "react-icons/md";
import { Link, useNavigate } from 'react-router-dom';
import Personal from './Personal';
import Pay from './Pay';

const DetailEmpolyess = () => {
    const navigate = useNavigate()
    const [activeTab,setActiveTab] = useState("personal")
    return (

      <div className="flex flex-col bg-blue-100">
        <div className="m-5 flex  flex-col gap-3">
        <MdOutlineKeyboardBackspace className='text-2xl cursor-pointer' onClick={()=>navigate(-1)}/>
          <p className='font-bold text-3xl'>Employee Profile</p>
     
        <div className='flex flex-col'>
        <div className="flex items-center gap-5">
            <h1
             onClick={()=>setActiveTab("personal")}
            className={`cursor-pointer text-2xl ${activeTab === "personal" ? "font-semibold text-red-800" :"text-black"} `}>Personal</h1>

            <h1
              onClick={()=>setActiveTab("pay")}
              
            className={`cursor-pointer text-2xl scale-95 ${activeTab === "pay" ? "text-red-800 font-bold" :"text-black"}  `}>Pay & Job</h1>

            {/* <Link className='cursor-pointer text-2xl  underline hover:text-blue-700 text-blue-400' to={} >Document</Link> */}
          </div>
  
          <hr className="my-2 w-full border-2 border-gray-800 mt-1" />
        </div>
         
  
                </div>
        {activeTab === "personal" && <Personal/>}
          {activeTab === "pay" &&  <Pay/> }
         

      </div>
    );
  };
  

export default DetailEmpolyess