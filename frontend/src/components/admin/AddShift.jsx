import React, { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { FaArrowLeft } from "react-icons/fa6"
import { Label } from "../ui/label"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import axios from "axios"
import { TIMESLOT_API } from "@/utilities/Constant"
import toast from "react-hot-toast"
import { Loader2 } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { useSelector } from "react-redux"
import { RadioGroup, RadioGroupItem } from "../ui/radio-group"

const AddShift = () => {
  const navigate = useNavigate()
  const [isLoading,setIsloading] = useState(false)
  
  const {departments} = useSelector((store)=>store.department)

  const {id} = useParams()
  const isEdit = Boolean(id)
 console.log("id",id)
  const [shift, setShift] = useState({
    startTime: "",
    endTime: "",
    department:"",
    active: true
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setShift((prev) => ({
      ...prev,
      [name]: value,
    }))
  }
  
  const handleDepartmentChange = (value) => {
    setShift((prev) => ({
      ...prev,
      department: value,
    }));
  };

  const handleSubmit = async(e) => {
    e.preventDefault()

    try {
      setIsloading(true)
      const Url = isEdit ? `${TIMESLOT_API}/update/${id}` : `${TIMESLOT_API}/create`;
       const method = isEdit ? "put" : "post"

      const res = await axios[method](Url,shift,{
        withCredentials:true
      })
      toast.success(res?.data?.message)
      navigate(-1)
      console.log("yaha active hoga",shift)
    } catch (error) {
      console.log(error)
      toast.error(error?.response?.data?.message)
    }finally{
      setIsloading(false)
    }

    if (shift.startTime >= shift.endTime) {
      alert("End time must be after start time")
      return
    }

    console.log("Shift Data:", shift)
   
  }

  // get single employee
  useEffect(()=>{
    if (!id) return
   const fetchSingleSlot = async()=>{
    try {
       const res = await axios.get(`${TIMESLOT_API}/singleSlot/${id}`)
        console.log("single slot",res?.data?.data)
        const slot = res?.data?.data
        setShift({
          startTime : slot?.startTime,
          endTime : slot?.endTime,
          department : slot?.department,
          active : slot?.active
        })
    } catch (error) {
      toast.error(error?.response?.data?.message)
    }
   }
   fetchSingleSlot()
  },[id])

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <div className="flex items-center justify-between">
            <FaArrowLeft
              className="ml-5 text-2xl cursor-pointer"
              onClick={() => navigate(-1)}
            />
            <h1 className="text-2xl font-semibold">Add Shift</h1>
            <span /> {/* keeps title centered */}
          </div>
        </CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col space-y-6 mx-3">
            <div className="grid grid-cols-2 gap-5">
              <div className="grid gap-2">
                <Label htmlFor="startTime">Start Time</Label>
                <Input
                  id="startTime"
                  type="time"
                  name="startTime"
                  value={shift.startTime}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="endTime">End Time</Label>
                <Input
                  id="endTime"
                  type="time"
                  name="endTime"
                  value={shift.endTime}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-5 ">
                <div className="grid gap-2">
                  <Label htmlFor="dep">Department</Label>
                  <Select
                   value={shift.department}
                   onValueChange={handleDepartmentChange}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Department" />
                    </SelectTrigger>
                   
                    <SelectContent>
                     {departments.map((dept) => (
                      <SelectItem
                        key={dept._id}
                         value={dept._id}
                       disabled={!dept.active}   // 🔒 disable inactive
                     className={!dept.active ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}>
                    {dept.departmentName}
                     {!dept.active && " (Inactive)"}
                      </SelectItem>
                     ))}
               </SelectContent>
                  </Select>
                </div>
                
              </div>
                {/* Radio Button */}
                <div className="grid gap-2">
                    <Label className='text-xl'>Status</Label>

                 <RadioGroup
                   className="flex gap-6"
                     value={shift.active ? "true" : "false"}
                      onValueChange={(value) =>
                        setShift((prev) => ({
                          ...prev,
                     active: value === "true",
                            }))
                          }>
                     <div className="flex items-center gap-2">
                     <RadioGroupItem value="true" id="active-true" />
                       <Label htmlFor="active-true">Active</Label>
                        </div>

                       <div className="flex items-center gap-2">
                       <RadioGroupItem value="false" id="active-false" />
                         <Label htmlFor="active-false">In-Active</Label>
                           </div>
                           </RadioGroup>
                        </div> 

            <Button className='cursor-pointer' type='submit' disabled={isLoading}>
              {isLoading && <Loader2 className='mr-2 h-4 w-4 animate-spin'/>}
              {isLoading ? "Please wait..." : "Save Shift"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

export default AddShift
