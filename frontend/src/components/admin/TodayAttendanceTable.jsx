import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { useSelector } from 'react-redux'

const TodayAttendanceTable = () => {
    const {attendance} = useSelector((store)=>store.Attendance);

  return (
    <Card>
    <CardHeader>
      <CardTitle className="text-xl">Today Attendance</CardTitle>
    </CardHeader>
    <CardContent>
      <Table>
        <TableHeader>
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
    attendance.lenght === 0 ? (
        <TableRow>
            <TableCell>Employee are not ablable</TableCell>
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

export default TodayAttendanceTable