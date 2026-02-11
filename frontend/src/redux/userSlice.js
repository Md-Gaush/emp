import { createSlice } from "@reduxjs/toolkit";

const initialState = {
     user :null,
     isAuthenticate:false
}

const userSlice = createSlice({
   name:"User",
   initialState,
   reducers:{
     setUser:(state,action)=>{
      state.user = action.payload;
      state.isAuthenticate = !!action.payload
     },
     loggout:(state)=>{
      state.user = null;
        state.isAuthenticate = false
     }
   }
})

export const {setUser,loggout} = userSlice.actions;
export default userSlice.reducer;