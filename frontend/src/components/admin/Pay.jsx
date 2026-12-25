import React, { useEffect, useState } from "react";
import axios from "axios";
import { Calendar } from "@/components/ui/calendar";
import { EMPLOYEE_API, SALARY_API } from "@/utilities/Constant";
import { useParams } from "react-router-dom";
import SalarySlip from "./SalarySlip";

/* ---------- DATE HELPER (timezone safe) ---------- */
const formatDate = (date) =>
  date.toLocaleDateString("en-CA"); // YYYY-MM-DD

const Pay = () => {
  const { id } = useParams();
  const [date, setDate] = useState(new Date());
  const [salary, setSalary] = useState(null);
  const [employee,setEmployee] = useState(null)

  /* ---------- Fetch Salary ---------- */
  const fetchSalary = async (selectedDate) => {
    const month = formatDate(selectedDate).slice(0, 7); // YYYY-MM
    const res = await axios.get(
      `${SALARY_API}/monthly/${id}?month=${month}`,
      { withCredentials: true }
    );
    setSalary(res.data);
  };
// employee 
const fetchEmployee = async()=>{
  try {
    const res = await axios.get(`${EMPLOYEE_API}/detail/${id}`)
    setEmployee(res?.data?.data)
  } catch (error) {
    console.log(error)
  }
  
}

  useEffect(() => {
    fetchSalary(date);
    if(id) fetchEmployee()
  }, [date,id]);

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
              <p className="text-2xl mb-2"><strong className="text-2xl">Employee Name:</strong> {employee?.fname} {employee?.lname}</p>
          <h2 className="text-xl font-bold mb-3">Salary Breakdown</h2>
      
          <p>Monthly Salary: ₹{salary?.monthlySalary}</p>
          <p>Per Day Salary: ₹{salary?.perDaySalary}</p>

          <div className="my-3 space-y-1">
            <p className="text-green-600">
              Present Days: {salary?.presentDays}
            </p>
            <p className="text-yellow-400">
              Leave Days: {salary?.leaveDays}
            </p>
            <p className="text-red-600">
              Absent Days: {salary?.absentDays}
            </p>
            <p>Overtime Hours: {salary?.overtimeHours} hrs</p>
        <p>Overtime Pay: ₹{salary?.overtimePay}</p>



          </div>

          <hr className="my-3" />

          <p className="text-lg font-semibold text-green-700">
            Total Pay: ₹{salary?.totalPay}
          </p>
        </div>
      )}
       
    </div>
      {/* ================= SALARY SLIP ================= */}
      {salary && employee && (
        <SalarySlip
          employee={employee}
          salary={salary}
          date={date}
        />
      )}
    </div>
  );
};

export default Pay;
