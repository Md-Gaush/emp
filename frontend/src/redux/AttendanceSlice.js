import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    attendance:[],
}

const attendanceSlice = createSlice({
    name:"Attendance",
    initialState,
    reducers:{
        setAttendance:(state,action)=>{
           state.attendance = action.payload
        },
    }
}) 

export const {setAttendance} = attendanceSlice.actions
export default attendanceSlice.reducer  