import mongoose from "mongoose"

const DeptSchema = new mongoose.Schema({
  departmentId: {
    type: String,
    unique: true,
    required: true,
  },
  departmentName: {
    type: String,
    unique: true,
    required: true,
  },
  active: {
    type: Boolean,
    default: true, 
  },
} , { timestamps: true })

const Department = mongoose.model("Department",DeptSchema)

export default Department;