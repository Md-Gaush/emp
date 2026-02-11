import { setEmployees } from "@/redux/EmpSlice"
import { EMPLOYEE_API } from "@/utilities/Constant"
import axios from "axios"
import { useEffect } from "react"
import { useDispatch } from "react-redux"


const useGetAllEmployee = () => {
    const dispatch = useDispatch()
  
     useEffect(()=>{
        const fetchAllEmployee = async()=>{
            try {
                const res = await axios.get(`${EMPLOYEE_API}/getAllEmployee`,{
                    withCredentials:true
                })
                console.log("employee aaiaya hai",res?.data?.data)
                dispatch(setEmployees(res?.data?.data))
            } catch (error) {
                console.log(error);
            }
        }
        fetchAllEmployee()
     },[dispatch])

}

export default useGetAllEmployee