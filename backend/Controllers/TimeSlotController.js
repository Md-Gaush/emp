import TimeSlot from "../Models/TimeSlotSchema.js";



// create time slot
export const createTimeSlot = async (req, res) => {
  try {
    const { startTime, endTime,
      department,active
       } = req.body;

    if (!startTime || !endTime) {
      return res.status(400).json({
        success: false,
        message: "Start time and end time are required",
      });
    }

    if (startTime >= endTime) {
      return res.status(400).json({
        success: false,
        message: "End time must be greater than start time",
      });
    }

    const timeSlot = await TimeSlot.create({ startTime, endTime ,department,active});

    return res.status(201).json({
      success: true,
      message: "Time slot created successfully",
      data: timeSlot,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
  };

// get all
export const getAllTimeSlots = async (req, res) => {
    try {
      const slots = await TimeSlot.find().sort({ startTime: 1 }).populate('department');
  
      return res.status(200).json({
        success: true,
        data: slots,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });
    }
  };

  // deleted Shift
  export const deletedShift = async(req,res)=>{
    try {
      const {id} = req.params
      const deletedShift = await TimeSlot.findByIdAndDelete(id)
      return res.status(200).json({
        success:true,
        message:"Shift Deleted Successfully..."
      })
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });
    }
   };
  
  //update time slot
 export const updateTimeSlot = async(req,res)=>{
   try {
      const {id} = req.params;
    
      const updateTimeSlot = await TimeSlot.findByIdAndUpdate(
        id,
        req.body,
        {
          new: true,
          runValidators: true,
        }
        )
        return res.status(200).json({
          success: true,
          message: "Time slot updated successfully",
          data: updateTimeSlot,
        })
   } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
   }
 }

 // get single 
 export const getSingleSlot = async(req,res)=>{
  try {
    const {id} = req.params
    const slot = await TimeSlot.findById(id);
    return res.status(200).json({
      success:true,
      data:slot
    })
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    }); 
  }
 }