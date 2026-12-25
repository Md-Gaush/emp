import React from 'react'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { Badge } from "@/components/ui/badge"
import { useNavigate } from 'react-router-dom'
import { FaRegEdit } from 'react-icons/fa'
import { AiTwotoneDelete } from 'react-icons/ai'
import { useDispatch, useSelector } from 'react-redux'
import useGetAllEmployee from '@/Hooks/useGetAllEmployee'
import axios from 'axios'
import { EMPLOYEE_API } from '@/utilities/Constant'
import toast from 'react-hot-toast'
import { removeEmployee } from '@/redux/EmpSlice'
import { BsEyeSlash } from "react-icons/bs";

const Employees = () => {
  useGetAllEmployee() 
    const navigate  = useNavigate()
    const {employees} = useSelector((state)=>state.employee)
   const dispatch = useDispatch()


   
    
    const handleDelete = async(id)=>{
      try {
        const res = await axios.delete(`${EMPLOYEE_API}/delete/${id}`,{
          withCredentials:true
        })
        toast.success(res?.data?.message);
        dispatch(removeEmployee(id))
      } catch (error) {
        console.log(error)
      }
    }

   
  
  return (
   <div>
    <Card>
       <CardHeader>
        <CardTitle className=''>
            All Employees
            </CardTitle>
        <CardAction >
            <Button className='cursor-pointer text-xs' onClick={()=>navigate('add-employees')} >Add New Employee</Button>
        </CardAction>
       </CardHeader>
       <CardContent>
       <Table>
  <TableCaption>A list of Employees.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead className="w-[100px]">Name</TableHead>
      <TableHead className="text-right">Department</TableHead>
      <TableHead className="text-right">Shift</TableHead>
      <TableHead className="text-right">Email</TableHead>
      <TableHead className="text-right">Contact</TableHead>
      <TableHead className="text-right">Status</TableHead>
      <TableHead className="text-right">Action</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {
      employees.map((employee)=>(
        <TableRow key={employee?._id}>
        <TableCell className="font-medium">{employee?.fname}{" "}{employee?.lname}</TableCell>
        <TableCell className="text-right">{employee?.department?.departmentName}</TableCell>
        <TableCell className="text-right">{`${employee?.shift?.startTime}-${employee?.shift?.endTime}`}</TableCell>
        <TableCell className="text-right">{employee?.email}</TableCell>
        <TableCell className="text-right">{employee?.phone}</TableCell>
        <TableCell className="text-right">
        <Badge className={employee.active ? 'bg-green-500' : 'bg-red-500'}>
  {employee.active ? 'Active' : 'Inactive'}
</Badge>
        </TableCell>
        <TableCell className="text-right space-x-2">
        <BsEyeSlash className="inline-block text-xl cursor-pointer text-yellow-500" 
          onClick={() => navigate(`details/${employee._id}`)}
        />
         <FaRegEdit className="inline-block text-xl cursor-pointer text-green-500" 
          onClick={() => navigate(`add-employees/${employee._id}`)}
        />
          <AiTwotoneDelete className="inline-block text-xl cursor-pointer text-red-600" 
          onClick={()=>handleDelete(employee._id)}
          />
           </TableCell>
      </TableRow>
      ))
    }
    
  </TableBody>
</Table>
       </CardContent>
    </Card>
   </div>
  )
}

export default Employees