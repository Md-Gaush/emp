import { setAttendance } from "@/redux/AttendanceSlice"
import { ATTENDANCE_API } from "@/utilities/Constant"
import axios from "axios"
import { useEffect } from "react"
import { useDispatch } from "react-redux"


const useGetTodayAttendance = () => {
    const dispatch = useDispatch()
   useEffect(()=>{
    const fetchTodayAttendanceForAdmin = async()=>{
        try {
            const res = await axios.get(`${ATTENDANCE_API}/attendance/today`,{withCredentials:true})
            
            dispatch(setAttendance(res?.data?.attendance))
        } catch (error) {
            console.log(error)
        }
    }
    fetchTodayAttendanceForAdmin()
   },[])
}

export default useGetTodayAttendance