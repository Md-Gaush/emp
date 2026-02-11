import React, { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { FaArrowLeft } from 'react-icons/fa6'
import { useNavigate, useParams } from 'react-router-dom'

import { Input } from '../ui/input'
import { Button } from '../ui/button'
import axios from 'axios'
import { DEPARTMENT_API } from '@/utilities/Constant'
import toast from 'react-hot-toast'
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Loader2 } from 'lucide-react'

const AddDepartment = () => {
    const navigate  = useNavigate()
    const { id } = useParams()
    const isEdit = Boolean(id)

    const [depInfo,setDepInfo] = useState({
        departmentId:"",
        departmentName:"",
        active:true
    })
    const [loading,setLoading] = useState(false)

   const handledepInfo = (e) =>{
    setDepInfo((prev)=>({
        ...prev,[e.target.name]:e.target.value
    }))
   }

   const handleSubmit = async(e) =>{
           e.preventDefault()
   
    try {
      setLoading(true)
      const url = isEdit ? `${DEPARTMENT_API}/updateDept/${id}` : `${DEPARTMENT_API}/createDept`
       const method = isEdit ? "put" : "post"
       const res = await axios[method](url, depInfo, {
        withCredentials: true,
      })
        
        toast.success(res?.data?.message )
        navigate(-1)
    } catch (error) {
       toast.error(error?.response?.data?.message )
       console.log(error)
    }finally{
      setLoading(false)
    }
   }

   // edit function
   useEffect(() => {
    if (!id) return
  
    const fetchDepartment = async () => {
      try {
        const res = await axios.get(`${DEPARTMENT_API}/getDept/${id}`, {
          withCredentials: true,
        })
     
        const dept = res?.data?.data
        setDepInfo({
          departmentId: dept?.departmentId,
          departmentName: dept?.departmentName,
          active: dept?.active,
        })
      } catch (error) {
        toast.error("Failed to load department")
      }
    }
  
    fetchDepartment()
  }, [id])

  return (
   <Card>
     <CardHeader>
      <CardTitle className=''>
     <div className='flex items-center justify-between'>
     <FaArrowLeft className='ml-5 text-2xl cursor-pointer' onClick={()=>navigate(-1)}/>
      <h1 className='text-2xl font-semibold'>Add Department</h1>
      <h1></h1>
     </div>
      </CardTitle>
    </CardHeader>
    <CardContent className=' '>
    <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-6 w-[80%] mx-10">
            <div className="grid gap-2">
              <Label htmlFor="id">Department Id</Label>
              <Input
                id="id"
                type="text"
                placeholder="Enter Department Id"
                required
                name="departmentId"
                value={depInfo.departmentId}
                onChange = {handledepInfo}
              />
            </div>
            <div className="grid gap-2">
             
                <Label htmlFor="dep">Department</Label>
                            
              <Input
               id="dep"
                type="text"
                placeholder="Enter Department " 
                name="departmentName"
                value={depInfo.departmentName}
                onChange={handledepInfo}
                required />
            </div>
            
            {/* Radio Button */}
            <div>
               <RadioGroup
                  value={depInfo.active ? "true" : "false"}
                 onValueChange={(value) => {
                 console.log("radio value:", value); // debug
                setDepInfo((prev) => ({
                    ...prev,
                 active: value === "true",
                   }));
                  }} >

                <div className="flex items-center gap-3">
                  <RadioGroupItem value="true" id="active-true" />
                   <Label htmlFor="active-true">Active</Label>
                 </div>

                    <div className="flex items-center gap-3">
                    <RadioGroupItem value="false" id="active-false" />
                   <Label htmlFor="active-false">In-Active</Label>
                 </div>
               </RadioGroup>
            </div>


            <Button className='cursor-pointer' type='submit' disabled={loading}>
              {loading && <Loader2 className='mr-2 h-4 w-4 animate-spin'/>}
              {loading ? "Please wait..." : "Submit"}
            </Button>
          </div>
        </form>
    </CardContent>
   </Card>
  )
}

export default AddDepartment