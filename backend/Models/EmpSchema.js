import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    empId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    salary: {
      type: Number,
      required: true,
      trim: true,
    },

    fname: {
      type: String,
      required: true,
      trim: true,
    },

    lname: {
      type: String,
      required: true,
      trim: true,
    },

    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department", 
      required: true,
    },
    
    shift:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"TimeSlot",
      required:true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
    },

    country: {
      type: String,
      required: true,
    },

    state: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    dob: {
      type: Date,
      required: true,
    },

    doj: {
      type: Date,
      required: true,
    },

    photo: {
      url: String,
      public_id: String
    },
    document: {
      url: String,
      public_id: String
    },
   
    address: {
      type: String,
    },

    password: {
      type: String,
      required: true,
     
    },

    active: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Employee = mongoose.model("Employee",employeeSchema)

export default Employee