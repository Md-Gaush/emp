import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    slots: [],
}

const timeSlotSlice = createSlice({
    name:"slot",
    initialState,
    reducers:{
        setSlots:(state,action)=>{
            state.slots = action.payload
        },
        removeSlots:(state,action)=>{
            state.slots = state.slots.filter(
                (slot) => slot._id !== action.payload
            )
        }
    }
})

export const {setSlots,removeSlots} = timeSlotSlice.actions
export default timeSlotSlice.reducer