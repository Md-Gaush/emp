import React, { useEffect, useState } from "react";
import axios from "axios";
import { Calendar } from "@/components/ui/calendar";
import { ATTENDANCE_API, SALARY_API } from "@/utilities/Constant";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";

/* ---------- DATE HELPER (timezone safe) ---------- */
const formatDate = (date) =>
  date.toLocaleDateString("en-CA"); // YYYY-MM-DD

const Pay = () => {
    const navigate = useNavigate();
  const [date, setDate] = useState(new Date());
  const [salary, setSalary] = useState(null);
  const [searchDate, setSearchDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [ attendance,setAttendance] = useState(null)

  /* ---------- Fetch Salary ---------- */
  const fetchSalary = async (selectedDate) => {
    const month = formatDate(selectedDate).slice(0, 7); // YYYY-MM
    try {
      const res = await axios.get(
        `${SALARY_API}/monthly?month=${month}`,
        { withCredentials: true }
      );
 
      setSalary(res.data);
    } catch (error) {
      console.log("yaha",error)
    }
    
  };

  const fetchAttendance = async()=>{
    try {
      const res = await axios.get(`${ATTENDANCE_API}/emp-attendance?date=${searchDate}`,
        {withCredentials:true}
      )
     
      setAttendance(res?.data?.attendance || []);
    } catch (error) {
      console.log(error)
    }
  }

  const displayDate =
  searchDate ||
  attendance?.[0]?.date ||
  new Date().toISOString().split("T")[0];
  
console.log("yahi dekna hai ki overtim hai ki nahi",attendance)

  useEffect(() => {
    fetchSalary(date);
    if(searchDate) fetchAttendance()
  }, [date,searchDate]);
 

  return (
    <div className="flex flex-col">
    <div className="p-6 flex gap-6">
      {/* ================= CALENDAR ================= */}
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-lg border w-[50%]"
        modifiers={{
          present: (day) =>
            salary?.calendar?.some(
              (d) => d.date === formatDate(day) && d.status === "PRESENT"
            ),
          leave: (day) =>
            salary?.calendar?.some(
              (d) => d.date === formatDate(day) && d.status === "LEAVE"
            ),
          absent: (day) =>
            salary?.calendar?.some(
              (d) => d.date === formatDate(day) && d.status === "ABSENT"
            ),
        }}
        modifiersClassNames={{
          present: "bg-green-500 text-white",
          leave: "bg-yellow-400 text-black",
          absent: "bg-red-500 text-white",
        }}
      />

      {/* ================= SALARY CARD ================= */}
      {salary && (
        <div className="border p-5 rounded-lg w-[50%] bg-white shadow-md">
          <h2 className="text-xl font-bold mb-3">Salary Breakdown</h2>

          <p>Monthly Salary: ₹{salary.monthlySalary}</p>
          <p>Per Day Salary: ₹{salary.perDaySalary}</p>
          

          <div className="my-3 space-y-1">
            <p className="text-green-600">
              Present Days: {salary.presentDays}
            </p>
            <p className="text-yellow-400">
              Leave Days: {salary.leaveDays}
            </p>
            <p className="text-red-600">
              Absent Days: {salary.absentDays}
            </p>
            <p>Overtime Hours: {salary.overtimeHours} hrs</p>
          <p>Overtime Pay: ₹{salary.overtimePay}</p>
          </div>

          <hr className="my-3" />

          <p className="text-lg font-semibold text-green-700">
            Total Pay: ₹{salary.totalPay}
          </p>
          <p className="text-sm cursor-pointer hover:underline hover:text-green-400"
           onClick={() => navigate("/user/download-pdf",{state:{salary}})}>Download Pdf</p>
        </div>
      )}
    </div>
     {/* table for attendance */}
        <Card>
    <CardHeader>
      <CardTitle className="text-xl">  ATTENDANCE (Date: {displayDate})</CardTitle>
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
    attendance?.length === 0 ? (
        <TableRow>
            <TableCell>{`${displayDate} you not present`}</TableCell>
        </TableRow>
    ):(
        
            attendance?.map((att)=>(
                <TableRow key={att?._id} >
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
                {att?.overtimeHours > 0 ? att.overtimeHours : "NA"}
                </TableCell>
        
              </TableRow>
            ))
      
    )
}

  

    </TableBody>

      </Table>
    </CardContent>
          </Card>
          <Outlet/>
    </div>
  );
};

export default Pay;
