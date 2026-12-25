import React, { useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { useReactToPrint } from "react-to-print";

const SalarySlip = ({ employee, salary, date }) => {
  const slipRef = useRef(null);

  if (!employee || !salary || !date) return null;

  const month = date.toLocaleString("en-US", { month: "long" });
  const year = date.getFullYear();

  /* ✅ NEW API (IMPORTANT) */
  const handlePrint = useReactToPrint({
    contentRef: slipRef,
    documentTitle: `Salary-Slip-${month}-${year}`,
    pageStyle: `
      @page {
        size: A4;
        margin: 20mm;
      }
      @media print {
        body {
          -webkit-print-color-adjust: exact;
        }
      }
    `,
  });

  return (
    <>
      {/* ================= PRINTABLE CONTENT ================= */}
      <div ref={slipRef} className="bg-white">
        <Card className="w-full max-w-3xl mx-auto mt-6 shadow-lg print:shadow-none">

          <CardHeader className="border-b text-center">
            <CardTitle className="text-2xl font-bold">
              Salary Slip – {month} {year}
            </CardTitle>
            <p className="text-sm text-gray-500">
              Generated on {new Date().toLocaleDateString()}
            </p>
          </CardHeader>

          <CardContent className="space-y-6 mt-4">

            {/* EMPLOYEE INFO */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <p><strong>Employee Name:</strong> {employee.fname} {employee.lname}</p>
              <p><strong>Employee ID:</strong> {employee.empId}</p>
              <p><strong>Department:</strong> {employee?.department?.departmentName}</p>
              <p><strong>Designation:</strong> {employee?.designation || "—"}</p>
              <p><strong>Date of Joining:</strong> {employee?.doj?.split("T")[0]}</p>
              <p>
                <strong>Shift:</strong>{" "}
                {employee?.shift?.startTime} - {employee?.shift?.endTime}
              </p>
            </div>

            <hr />

            {/* SALARY INFO */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <p><strong>Monthly Salary:</strong> ₹{salary.monthlySalary}</p>
              <p><strong>Per Day Salary:</strong> ₹{salary.perDaySalary}</p>

              <p className="text-green-600">
                <strong>Present Days:</strong> {salary.presentDays}
              </p>
              <p className="text-yellow-500">
                <strong>Leave Days:</strong> {salary.leaveDays}
              </p>
              <p className="text-red-600">
                <strong>Absent Days:</strong> {salary.absentDays}
              </p>

              <p><strong>Overtime Hours:</strong> {salary.overtimeHours} hrs</p>
              <p><strong>Overtime Pay:</strong> ₹{salary.overtimePay}</p>
            </div>

            <hr />

            {/* TOTAL */}
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold">Total Pay</h2>
              <h2 className="text-xl font-bold text-green-700">
                ₹{salary.totalPay}
              </h2>
            </div>

          </CardContent>
        </Card>
      </div>

      {/* ================= ACTION ================= */}
      <div className="flex justify-end max-w-3xl mx-auto mt-4 print:hidden">
        <Button variant="outline" onClick={handlePrint} className='cursor-pointer'>
          Print / Save PDF
        </Button>
      </div>
    </>
  );
};

export default SalarySlip;