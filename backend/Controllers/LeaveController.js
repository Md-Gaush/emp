import { populate } from "dotenv";
import Leave from "../Models/user/LeaveSchema.js";

// create Leave
export const createLeave = async(req,res)=>{
    try {
         const userId = req.id;
         const { leave, start, end, description } = req.body;
         if(!leave || !start || !end || !description){
            return res.status(409).json({
                message:"Something is missing",
                success:false
            })
         };
      if (new Date(end) < new Date(start)) {
        return res.status(400).json({
          success: false,
          message: "End date cannot be before start date",
        });
      }
      const newLeave = await Leave.create({
        employee:userId,
        leave,
        start,
        end,
        description,
        status: "pending", 
      })

      return res.status(200).json({
        success: true,
      message: "Leave request submitted successfully",
      leave: newLeave,
      })

    } catch (error) {
        return res.status(500).json({
            message:"Internal Server Error",
            success:false
        })
    }
}

// get my leaves
export const getMyLeaves = async(req,res)=>{
  try {
    const userId = req.id;
    const leaves = await Leave.find({employee:userId})
    .populate("employee", "empId fname lname email")
    .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      leaves,
    });

  } catch (error) {
    return res.status(500).json({
      message:"Internal Server Error",
      success:false
  })
  }
}

// cancel Leave
export const cancelLeave = async(req,res)=>{
  try {
    const leaveId = req.params.id;
    const leave = await Leave.findById(leaveId);
    if(leave.status !== "pending"){
      return res.status(400).json({
        success:false,
        message:"Only pending leave can be cancelled"
      })
    };

    await Leave.findByIdAndDelete(leaveId);

    return res.status(200).json({
      success :true,
      message: "Leave cancelled successfully",
    })
    
  } catch (error) {
    return res.status(500).json({
      message:"Internal Server Error",
      success:false,
    })
  }
}

// get All Leaves
export const getAllLeaves = async(req,res)=>{
  try {
    const leaves = await Leave.find()
    .populate(
      {
      path: "employee",
     
      populate: {
        path: "department",
       
      },
    }
  )
    .sort({ createdAt: -1 });
  
    return res.status(200).json({
      success:true,
     data: leaves
    })
  } catch (error) {
    return res.status(500).json({
      message:"Internal Server Error",
      success:false,
    })
  }
}

// update leave Status
export const updateLeaveStatus = async(req,res)=>{
  try {
      const {status} = req.body
      const leaveId = req.params.id;
      const leave = await Leave.findById(leaveId)
      // ✅ Prevent re-update
    // if (leave.status !== "pending") {
    //   return res.status(400).json({
    //     success: false,
    //     message: `Leave already ${leave.status}`,
    //   });
    // }

    leave.status = status;
    await leave.save()

    return res.status(200).json({
      success: true,
      message: `Leave ${status} successfully`,
      leave
    });
  } catch (error) {
    return res.status(500).json({
      message:"Internal Server Error",
      success:false,
    })
  }
}

// find leave date
export const leaveDate = async(req,res)=>{
  try {
    const empId  = req.id;
    const leave = await Leave.find({
      employee : empId,
      status:"accepted",
    })
   return res.status(200).json({
    success:true,
    leave
   })

  } catch (error) {
    return res.status(500).json({
      message:"Internal Server Error",
      success:false,
    })
  }
}