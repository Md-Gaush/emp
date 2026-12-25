import React, { useEffect, useState } from 'react'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { useDispatch, useSelector } from 'react-redux'
import { Input } from '../ui/input'
import axios from 'axios'
import { ATTENDANCE_API } from '@/utilities/Constant'
import { setAttendance } from '@/redux/AttendanceSlice'



const AttendanceList = () => {
    const dispatch = useDispatch()
    const {attendance} = useSelector((store)=>store.Attendance);
    const [searchDate,setSearchDate] = useState("")

    const displayDate =
  searchDate || attendance[0]?.date || new Date().toISOString().split("T")[0];
 

    useEffect(()=>{
       const fetchAttendance = async()=>{
        try {
           const res = await axios.get(`${ATTENDANCE_API}/attendance?date=${searchDate}`)
          
               dispatch(setAttendance(res?.data?.attendance))
        } catch (error) {
            console.log(error)
        }
       }
       if(searchDate) fetchAttendance()
    },[searchDate])
     
      
  return (
    <Card>
    <CardHeader>
      <CardTitle className="text-xl"> ATTENDANCE (Date: {displayDate})</CardTitle>
      <CardAction>
      <Input
         type="date"
         className="cursor-pointer"
         value={searchDate}
         onChange={(e) => setSearchDate(e.target.value)}
     />

      </CardAction>
    </CardHeader>
    <CardContent>
      <Table>
        <TableHeader>
            {/* <h1>{attendance[0]?.date}</h1> */}
          <TableRow>
            <TableHead className="w-[100px]">Emp Id</TableHead>
            <TableHead className="text-right">Emp Name</TableHead>
            <TableHead className="text-right">Department</TableHead>
            <TableHead className="text-right">Shift </TableHead>
            <TableHead className="text-right">Start Time </TableHead>
            <TableHead className="text-right">End Time </TableHead>
            <TableHead className="text-right">Over Time </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>

{
    attendance.length === 0 ? (
        <TableRow>
            <TableCell>Employee are not avilable</TableCell>
        </TableRow>
    ):(
        
            attendance.map((att)=>(
                <TableRow key={att._id} >
                <TableCell className="font-medium">
                  {att?.employee?.empId}
                </TableCell>
            
                <TableCell className="text-right">
                 {`${att?.employee?.fname} ${att?.employee?.lname}`}
                </TableCell>
            
                <TableCell className="text-right">
                {att?.employee?.department?.departmentName}
                </TableCell>
        
                <TableCell className="text-right">
                    {`${att?.employee?.shift?.startTime}-${att?.employee?.shift?.endTime}`}
                </TableCell>
        
                <TableCell className="text-right">
                    {att?.startTime}{" "}{att?.startStatus}
                </TableCell>
                <TableCell className="text-right">
                    {att?.endTime}{" "}{att?.endStatus}
                </TableCell>
                <TableCell className="text-right">
                    {att?.overtimeHours > 0 ? att?.overtimeHours : "NA" }
                </TableCell>
        
              </TableRow>
            ))
      
    )
}

  

</TableBody>

      </Table>
    </CardContent>
  </Card>
  )
}

export default AttendanceList