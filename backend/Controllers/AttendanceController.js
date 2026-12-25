import { populate } from "dotenv";
import Attendance from "../Models/AttendanceSchema.js";
import Employee from "../Models/EmpSchema.js";

// helper
const toMinutes = (time) => {
    const [h, m] = time.split(":").map(Number);
    return h * 60 + m;
  };

  // employee strat attendance
export const startAttendance = async(req,res)=>{
    try {
        const userId = req.id;
       
        // 1️⃣ Employee + Shift populate
    const employee = await Employee.findById(userId).populate("shift");
    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
        success: false,
      });
    }
    const shiftStartTime = employee.shift.startTime; // "09:00"
    // 2️⃣ Today date (YYYY-MM-DD)
    const today = new Date().toISOString().split("T")[0];
    // 3️⃣ Check if already started today
    const alreadyStarted = await Attendance.findOne({
        employee: employee._id,
        date: today,
      });
      if (alreadyStarted) {
        return res.status(400).json({
          message: "Attendance already started for today",
          success: false,
        });
      }
       // 4️⃣ Server current time
    const now = new Date();  
    const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

    // 5️⃣ Decide start status
    let startStatus = "ON_TIME";
    if (toMinutes(currentTime) > toMinutes(shiftStartTime)) {
      startStatus = "LATE";
    }
     // 6️⃣ Save attendance
     const attendance = await Attendance.create({
        employee: employee._id,
        date: today,
        startTime: currentTime,
        startStatus,
      });
      return res.status(201).json({
        message: "Attendance started successfully",
        success: true,
        attendance,
      });

    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message:"Internal Server Error",
            success:false
        })
    }
}

// employee end attendance
export const endAttendance = async (req, res) => {
  try {
    const userId = req.id;

    // 1️⃣ Employee + shift populate
    const employee = await Employee.findById(userId).populate("shift");
    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
        success: false,
      });
    }

    const shiftEndTime = employee.shift.endTime; // "18:00"

    // 2️⃣ Today date
    const today = new Date().toISOString().split("T")[0];

    // 3️⃣ Find today's attendance
    const attendance = await Attendance.findOne({
      employee: employee._id,
      date: today,
    });

    if (!attendance) {
      return res.status(400).json({
        message: "Start attendance first",
        success: false,
      });
    }

    // 4️⃣ Prevent duplicate end
    if (attendance.endTime) {
      return res.status(400).json({
        message: "Attendance already ended",
        success: false,
      });
    }

    // 5️⃣ Server current time
    const now = new Date();
    const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")}`;

    // 6️⃣ Decide end status
    let endStatus = "ON_TIME";
    let overtimeHours = 0;
    const  currentMin = toMinutes(currentTime)
    const shiftEndMin = toMinutes(shiftEndTime)

    if ( currentMin < shiftEndMin) {
      endStatus = "EARLY_END";
    } else if (currentMin > shiftEndMin) {
      endStatus = "OVER_TIME";
      const overtimeMinutes = currentMin - shiftEndMin;
      overtimeHours = Math.floor(overtimeMinutes / 60);
    }

    // 7️⃣ Update attendance
    attendance.endTime = currentTime;
    attendance.endStatus = endStatus;
    attendance.overtimeHours = overtimeHours;
    await attendance.save();

    return res.status(200).json({
      message: "Attendance ended successfully",
      success: true,
      attendance,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
    });
  }
};

// get today attendance for admin
export const getTodayAttendanceForAdmin = async(req,res)=>{
  try {
     const today = new Date().toISOString().split("T")[0];
     const attendanceList = await Attendance.find({date:today})
       .populate({
        path:"employee",
        populate: [
          { path: "department" },
          { path: "shift" }
        ]
       }).sort({startTime:1});
     
       return res.status(200).json({
        success:true,
        attendance:attendanceList,
       })

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
    });
  }
}

// Attendance for admin  by date
export const getAttendanceByDate = async(req,res)=>{
  try {
      const {date} = req.query;
     
      const attendance = await Attendance.find({date})
      .populate({
        path:"employee",
        populate:[
          {path:"department"},
          {path:"shift"}
        ]
      })

      return res.status(200).json({
        success:true,
        attendance
      })

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
    });
  }
}

// get today attendance for user
export const getTodayAttendance = async(req,res)=>{
  try {
    const userId  = req.id;
    const today = new Date().toISOString().split("T")[0]
    const attendance = await Attendance.findOne({
       employee : userId,
       date:today
    })
    
    return res.status(200).json({
      success:true,
      attendance
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
    });
  }
}

// get attendance by employee with date
export const getEmployeeAttendanceByDate = async(req,res)=>{
  try {
    const empId = req.id
    const {date} = req.query;
   
      const attendance = await Attendance.find({
        employee:empId,
        date:date
      }).populate({
        path:"employee",
        populate:[
          {path:"department"},
          {path:"shift"}
        ]
      })
      return res.status(200).json({
        success:true,
        attendance
      })
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
    });
  }
}