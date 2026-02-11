import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    employees : [],
   
}

const empSlice  = createSlice({
    name:"employee",
    initialState,
    reducers:{
        setEmployees:(state,action)=>{
          state.employees = action.payload
        },
        removeEmployee:(state,action)=>{
            state.employees = state.employees.filter(
                (emp)=>emp._id !== action.payload)
        }
    }
})

export const {setEmployees, removeEmployee} = empSlice.actions;
export default empSlice.reducer