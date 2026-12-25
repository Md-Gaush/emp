import React, { useEffect, useState } from 'react'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { EMPLOYEE_API } from '@/utilities/Constant';
const Personal = () => {
    const {id} = useParams()
    const navigate = useNavigate()
    const [employee,setEmployee] = useState(null)
    const [loading,setLoading] = useState(true)
    
    useEffect(()=>{
        const fetchEmployee = async()=>{
          try {
            const res = await axios.get(`${EMPLOYEE_API}/detail/${id}`)
            setEmployee(res?.data?.data)
          } catch (error) {
            console.log(error)
          }finally{
            setLoading(false)
          }
          
        }
        if(id) fetchEmployee()
    },[id])
  return (
    <>
    {
      loading ? (<h1>Profile Is Loading...</h1>) :(
        <div className="flex gap-3 m-5">
        <Card className='w-1/3'>
        <CardContent>
            <div className='flex flex-col items-center space-y-1'>
            <Avatar className='size-28'>
<AvatarImage src={ employee?.photo?.url || "https://github.com/shadcn.png"} />
<AvatarFallback>CN</AvatarFallback>
             </Avatar>
              <h1>{`${employee?.fname} ${employee?.lname}`}</h1>
              <h1>{employee?.email}</h1>
              <hr className="my-4 w-full border-t-2 border-gray-800" />
            </div>
            <div className='flex flex-col space-y-2'>
               <div>
                <h1>Status</h1>
                <h1 className='text-xs'>{employee?.active ? "Active" :"In-Active"}</h1>
               </div>
               <div>
                <h1>Phone</h1>
                <h1 className='text-xs'>{employee?.phone}</h1>
               </div>
            </div>
        </CardContent>
        </Card>
        <Card className='w-2/3'>
         <CardHeader>
            <CardTitle className='text-xl'>Employment Information</CardTitle>
            <CardAction className='text-sm text-blue-500 cursor-pointer' onClick={() => navigate(`/admin/employees/add-employees/${employee._id}`)}>Edit...</CardAction>
         </CardHeader>
         <CardContent>
            <div className='flex flex-col space-y-3'>
           
            <div className=' w-2/3 flex items-center justify-between'>
            <p>Emp Id:</p>
            <h1>{employee?.empId}</h1>
            </div>

            <div className=' w-2/3 flex items-center justify-between'>
            <p>Date Hired:</p>
            <h1>{employee?.doj?.split("T")[0]}</h1>
            </div>


            <div className=' w-2/3 flex items-center justify-between'>
            <p>Department:</p>
            <h1>{employee?.department?.departmentName}</h1>
            </div>

            <div className=' w-2/3 flex items-center justify-between'>
            <p>Shift:</p>
            <h1>{`${employee?.shift?.startTime}-${employee?.shift?.endTime}`}</h1>
           </div>

           <div className=' w-2/3 flex items-center justify-between'>
            <p>State:</p>
            <h1>{employee?.state}</h1>
            </div>

           <div className=' w-2/3 flex items-center justify-between'>
            <p>Address:</p>
            <h1>{employee?.address}</h1>
            </div>

     
            </div> 
            
         </CardContent>
        </Card>
      </div>
      )
    }
     
    </>
  )
}

export default Personal