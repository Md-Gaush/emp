import { setSlots } from "@/redux/TimeSlotSlice"
import { TIMESLOT_API } from "@/utilities/Constant"
import axios from "axios"
import { useEffect } from "react"
import { useDispatch } from "react-redux"


const useGetAllSlot = () => {
    const dispatch = useDispatch()
   useEffect(()=>{
     const fetchAllSlot = async()=>{
        try {
            const res = await axios.get(`${TIMESLOT_API }/all`,{
                withCredentials:true
            })
            console.log("sab slot hai",res?.data?.data)
            dispatch(setSlots(res?.data?.data))
        } catch (error) {
            console.log(error);
        }
     }
     fetchAllSlot()
   },[])
}

export default useGetAllSlot
