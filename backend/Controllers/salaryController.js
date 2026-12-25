import Attendance from "../Models/AttendanceSchema.js";
import Employee from "../Models/EmpSchema.js";
import Leave from "../Models/user/LeaveSchema.js";

/* =========================
   DATE HELPERS (IMPORTANT)
========================= */
// Local YYYY-MM-DD (timezone safe)
const toDateString = (date) => date.toLocaleDateString("en-CA");

/* =========================
   Month Range Helper
========================= */
export const getMonthRange = (date) => {
  const year = date.getFullYear();
  const month = date.getMonth();

  const start = new Date(year, month, 1);
  const end = new Date(year, month + 1, 0);

  return { start, end };
};

/* =========================
   Get All Dates of Month
========================= */
const getAllDatesOfMonth = (start, end) => {
  const dates = [];
  let current = new Date(start);

  while (current <= end) {
    dates.push(toDateString(current));
    current.setDate(current.getDate() + 1);
  }
  return dates;
};

// admin k liye

/* ================= MONTHLY SALARY ================= */
export const getMonthlySalary = async (req, res) => {
  try {
    const employeeId = req.params.id;
    const { month } = req.query;

    const employee = await Employee.findById(employeeId);
    if (!employee) {
      return res.status(404).json({ success: false, message: "Employee not found" });
    }

    const selectedDate = month ? new Date(`${month}-01`) : new Date();
    const { start, end } = getMonthRange(selectedDate);

    const totalDaysInMonth = end.getDate();
    const monthlySalary = employee.salary;
    const perDaySalary = monthlySalary / totalDaysInMonth;

    /* ---------- Attendance ---------- */
    const attendance = await Attendance.find({
      employee: employeeId,
      date: { $gte: toDateString(start), $lte: toDateString(end) },
    });

    /* ---------- Leaves ---------- */
    const leaves = await Leave.find({
      employee: employeeId,
      status: "accepted",
      start: { $lte: end },
      end: { $gte: start },
    });

    /* ---------- Calendar ---------- */
    const allDates = getAllDatesOfMonth(start, end);

    let presentDays = 0;
    let leaveDays = 0;
    let absentDays = 0;

    const calendar = allDates.map((date) => {
      const isPresent = attendance.some((a) => a.date === date);
      const isLeave = leaves.some((l) => {
        const s = toDateString(new Date(l.start));
        const e = toDateString(new Date(l.end));
        return date >= s && date <= e;
      });

      let status = "ABSENT";
      if (isPresent) {
        status = "PRESENT";
        presentDays++;
      } else if (isLeave) {
        status = "LEAVE";
        leaveDays++;
      } else {
        absentDays++;
      }

      return { date, status };
    });

    /* ---------- OVERTIME ---------- */
    const hourlyRate = monthlySalary / (totalDaysInMonth * 8);
    const overtimeRate = hourlyRate * 1.5;

    let totalOvertimeHours = 0;
    attendance.forEach((a) => {
      totalOvertimeHours += a.overtimeHours || 0;
    });

    const overtimePay = totalOvertimeHours * overtimeRate;

    /* ---------- FINAL PAY ---------- */
    const payableDays = presentDays + leaveDays;
    const totalPay = payableDays * perDaySalary + overtimePay;

    res.status(200).json({
      success: true,
      month: toDateString(selectedDate).slice(0, 7),

      monthlySalary,
      perDaySalary: perDaySalary.toFixed(2),

      presentDays,
      leaveDays,
      absentDays,

      overtimeHours: totalOvertimeHours,
      overtimePay: overtimePay.toFixed(2),

      totalPay: totalPay.toFixed(2),
      calendar,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Salary calculation failed" });
  }
};

// user k liye
// export const getMonthlySalaryForUser = async (req, res) => {
//   try {
//     const employeeId = req.id;
//     const { month } = req.query; // YYYY-MM

//     /* ---------- Employee ---------- */
//     const employee = await Employee.findById(employeeId);
//     if (!employee) {
//       return res.status(404).json({
//         success: false,
//         message: "Employee not found",
//       });
//     }

//     /* ---------- Month ---------- */
//     const selectedDate = month ? new Date(`${month}-01`) : new Date();
//     const { start, end } = getMonthRange(selectedDate);

//     const totalDaysInMonth = end.getDate();

//     /* ---------- Salary ---------- */
//     const monthlySalary = employee.salary;
//     const perDaySalary = monthlySalary / totalDaysInMonth;

//     /* ---------- Attendance ---------- */
//     const attendance = await Attendance.find({
//       employee: employeeId,
//       date: {
//         $gte: toDateString(start),
//         $lte: toDateString(end),
//       },
//     });

//     /* ---------- Leaves ---------- */
//     const leaves = await Leave.find({
//       employee: employeeId,
//       status: "accepted",
//       start: { $lte: end },
//       end: { $gte: start },
//     });

//     /* ---------- Calendar Build ---------- */
//     const allDates = getAllDatesOfMonth(start, end);

//     let presentDays = 0;
//     let leaveDays = 0;
//     let absentDays = 0;

//     const calendar = allDates.map((date) => {
//       const isPresent = attendance.some((a) => a.date === date);

//       const isLeave = leaves.some((l) => {
//         const s = toDateString(new Date(l.start));
//         const e = toDateString(new Date(l.end));
//         return date >= s && date <= e;
//       });

//       let status = "ABSENT";

//       if (isPresent) {
//         status = "PRESENT";
//         presentDays++;
//       } else if (isLeave) {
//         status = "LEAVE";
//         leaveDays++;
//       } else {
//         absentDays++;
//       }

//       return { date, status };
//     });

//     /* ---------- Final Salary ---------- */
//     const payableDays = presentDays + leaveDays;
//     const totalPay = payableDays * perDaySalary;

//     /* ---------- Response ---------- */
//     res.status(200).json({
//       success: true,
//       month: toDateString(selectedDate).slice(0, 7),
//       totalDaysInMonth,
//       monthlySalary,
//       perDaySalary: perDaySalary.toFixed(2),
//       presentDays,
//       leaveDays,
//       absentDays,
//       totalPay: totalPay.toFixed(2),
//       calendar,
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({
//       success: false,
//       message: "Salary calculation failed",
//     });
//   }
// };


export const getMonthlySalaryForUser = async (req, res) => {
  try {
    const employeeId = req.id;
    const { month } = req.query;

    const employee = await Employee.findById(employeeId);
    if (!employee) {
      return res.status(404).json({ success: false, message: "Employee not found" });
    }

    const selectedDate = month ? new Date(`${month}-01`) : new Date();
    const { start, end } = getMonthRange(selectedDate);

    const totalDaysInMonth = end.getDate();
    const monthlySalary = employee.salary;
    const perDaySalary = monthlySalary / totalDaysInMonth;

    /* ---------- Attendance ---------- */
    const attendance = await Attendance.find({
      employee: employeeId,
      date: { $gte: toDateString(start), $lte: toDateString(end) },
    });

    /* ---------- Leaves ---------- */
    const leaves = await Leave.find({
      employee: employeeId,
      status: "accepted",
      start: { $lte: end },
      end: { $gte: start },
    });

    /* ---------- Calendar ---------- */
    const allDates = getAllDatesOfMonth(start, end);

    let presentDays = 0;
    let leaveDays = 0;
    let absentDays = 0;

    const calendar = allDates.map((date) => {
      const isPresent = attendance.some((a) => a.date === date);
      const isLeave = leaves.some((l) => {
        const s = toDateString(new Date(l.start));
        const e = toDateString(new Date(l.end));
        return date >= s && date <= e;
      });

      let status = "ABSENT";
      if (isPresent) {
        status = "PRESENT";
        presentDays++;
      } else if (isLeave) {
        status = "LEAVE";
        leaveDays++;
      } else {
        absentDays++;
      }

      return { date, status };
    });

    /* ---------- OVERTIME ---------- */
    const hourlyRate = monthlySalary / (totalDaysInMonth * 8);
    const overtimeRate = hourlyRate * 1.5;

    let totalOvertimeHours = 0;
    attendance.forEach((a) => {
      totalOvertimeHours += a.overtimeHours || 0;
    });

    const overtimePay = totalOvertimeHours * overtimeRate;

    /* ---------- FINAL PAY ---------- */
    const payableDays = presentDays + leaveDays;
    const totalPay = payableDays * perDaySalary + overtimePay;

    res.status(200).json({
      success: true,
      month: toDateString(selectedDate).slice(0, 7),

      monthlySalary,
      perDaySalary: perDaySalary.toFixed(2),

      presentDays,
      leaveDays,
      absentDays,

      overtimeHours: totalOvertimeHours,
      overtimePay: overtimePay.toFixed(2),

      totalPay: totalPay.toFixed(2),
      calendar,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Salary calculation failed" });
  }
};