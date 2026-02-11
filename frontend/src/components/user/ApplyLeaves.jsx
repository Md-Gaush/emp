import React, { useState } from "react";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { LEAVE_API, Leaves } from "@/utilities/Constant";
import toast from "react-hot-toast";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ApplyLeaves = () => {
  const navigate = useNavigate()
  const [isLoading,setIsLoading] = useState(false)
  const [inputData, setInputData] = useState({
    leave: "",
    start: "",
    end: "",
    description: "",
  });
  const handleCancel = ()=>{
    setInputData({
      leave: "",
    start: "",
    end: "",
    description: "",
    })
  }

  const handleInputData = async(e)=>{
    e.preventDefault()
    try {
      setIsLoading(true)
      const res = await axios.post(`${LEAVE_API}/create`,inputData,{withCredentials:true})
       toast.success(res?.data?.message)
        navigate('/user/leave')
    } catch (error) {
      console.log("error",error)
      toast.error(error?.response?.data?.meaasge)
    }
    console.log(inputData,"yahi dekhna hai")
  }

  return (
    <div className="bg-blue-100 w-full min-h-screen ">
      <div className="flex flex-col p-5 gap-1">
        <h1 className="text-2xl">Apply For Leave</h1>
        <h1>Leave Request</h1>
        <hr className="border-1 border-black" />
      </div>
      <form onSubmit={ handleInputData} >
      <div className="flex flex-col mx-5 space-y-3">
        
        <div className="grid grid-cols-2 gap-5 ">
          <div className="grid gap-2 ">
            <Label htmlFor="dep">Leave Type</Label>
            <Select
              value={inputData.leave}
              onValueChange={(value) =>
                setInputData({ ...inputData, leave: value })
              }
            >
              <SelectTrigger className="w-full bg-white">
                <SelectValue placeholder="Select Leave Type" />
              </SelectTrigger>

              <SelectContent>
                {Leaves.map((leave, i) => (
                  <SelectItem key={i} value={leave.type}>
                    {leave.type}
                  </SelectItem>
                ))}
                  </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 ">
          <div className="grid gap-2">
            <Label htmlFor="start">Start Date</Label>
            <Input
              id="start"
              type="date"
              required
              name="start"
              value={inputData.start}
              onChange={(e) =>
                setInputData({ ...inputData, start: e.target.value })
              }
              className="bg-white"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="end">End Date</Label>
            <Input
              id="end"
              type="date"
              required
              name="end"
              value={inputData.end}
              onChange={(e) =>
                setInputData({ ...inputData, end: e.target.value })
              }
              className="bg-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 ">
          <div className="grid gap-2">
            <Label htmlFor="start">Request Comments</Label>
            <Textarea
              className="bg-white"
              value={inputData.description}
              onChange={(e) =>
                setInputData({ ...inputData, description: e.target.value })
              }
            />
          </div>
        </div>
        <Button
          variant="outline"
          className="cursor-pointer bg-yellow-300 hover:bg-yellow-600"
          onClick={handleCancel}
          type="button" 
        >
          Cancel
        </Button>
        <Button className="cursor-pointer mb-5" type='submit' >Submit</Button>
       
      </div>
      </form>
    </div>
  );
};

export default ApplyLeaves;
