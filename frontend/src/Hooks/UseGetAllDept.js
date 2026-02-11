import { setDepartments } from "@/redux/DeptSlice"
import { DEPARTMENT_API } from "@/utilities/Constant"
import axios from "axios"
import { useEffect } from "react"

import { useDispatch } from "react-redux"



const useGetAllDept = () => {
    const dispatch = useDispatch()
    
   useEffect(()=>{
     const fetchAllDept = async()=>{
      try {
        const res = await axios.get(`${DEPARTMENT_API}/getAllDept`,{
            withCredentials:true
        })
        console.log("get all dept",res?.data?.data)
       dispatch(setDepartments(res?.data?.data))
      } catch (error) {
      
        console.log(error);
      }
     }
     fetchAllDept()
   },[dispatch])
}

export default useGetAllDept