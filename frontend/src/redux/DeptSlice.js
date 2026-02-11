import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  departments: [],
}

const deptSlice = createSlice({
  name: "department",
  initialState,
  reducers: {
    setDepartments: (state, action) => {
      state.departments = action.payload
    },
    removeDepartment: (state, action) => {
      state.departments = state.departments.filter(
        (dept) => dept._id !== action.payload
      )
    },
  },
})

export const { setDepartments, removeDepartment } = deptSlice.actions
export default deptSlice.reducer
