import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: true,
    },

    date: {
      type: String, 
      required: true,
    },

    startTime: String,
    endTime: String,

    startStatus: {
      type: String,
      enum: ["ON_TIME", "LATE"],
    },

    endStatus: {
      type: String,
      enum: ["ON_TIME", "EARLY_END", "OVER_TIME"],
    },
    overtimeHours: {
      type: Number,
      default: 0,
    }
  },
  { timestamps: true }
);

const Attendance = mongoose.model("Attendance", attendanceSchema);

export default Attendance;