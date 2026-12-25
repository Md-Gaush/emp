import { combineReducers, configureStore } from '@reduxjs/toolkit'
import DeptReducer from './DeptSlice' 
import EmpReducer from './EmpSlice'
import SlotReducer from './TimeSlotSlice'
import AdminReducer from './AdminSlice'
import UserReducer from './userSlice'
import AttendanceSlice from './AttendanceSlice'

import { createRoot } from 'react-dom/client'

import {
  
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist'
import storage from 'redux-persist/lib/storage'

const persistConfig = {
  key: 'root',
  version: 1,
  storage,
}
const rootReducer = combineReducers({
  department:DeptReducer,
    employee:EmpReducer,
    slot:SlotReducer,
    admin:AdminReducer,
    User:UserReducer,
    Attendance:AttendanceSlice
})

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})
  // reducer: {
  //   department:DeptReducer,
  //   employee:EmpReducer,
  //   slot:SlotReducer,
  //   admin:AdminReducer,
  //   User:UserReducer
  // },
// })