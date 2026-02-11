import React, { useState } from 'react'
import { Dialog, DialogContent, DialogTrigger } from '../ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import axios from 'axios';
import { EMPLOYEE_API } from '@/utilities/Constant';
import { loggout, setUser } from '@/redux/userSlice';
import { Loader2 } from 'lucide-react';

const UserNavbar = () => {
    const [isLoading,setIsLoading] = useState(false)
    const [open, setOpen] = useState(false);
    const {user} = useSelector((store)=>store.User)
    console.log("User Baaba",user)
    const dispatch = useDispatch()

  const [inputData, setInputData] = useState({
    
    photo: null,
  });

  //update pfofile
  const handleUpdate = async()=>{
     try {
      setIsLoading(true);
      const formData = new FormData()
      if(inputData.photo){
        formData.append("photo",inputData.photo)
      }
      const res = await axios.put(`${EMPLOYEE_API}/employee/update`,formData,{withCredentials:true})
      toast.success(res?.data?.message)
      console.log("upload image check",res?.data)
      dispatch(setUser(res?.data?.user))
      setOpen(false)
     } catch (error) {
      console.log(error)
      toast.error(error?.response?.data?.message)
     }finally{
      setIsLoading(false);
     }

  }



 // loggout
 const handleLogout = async()=>{
  try {
     const res  = await axios.get(`${EMPLOYEE_API}/employee/logout`,{withCredentials:true})
     toast.success(res?.data?.message)
    dispatch(loggout())
  } catch (error) {
    console.log(error);
    toast.error(error?.response?.data?.message)
  }
 }

  return (
    <div className="h-full flex items-center justify-between mx-6 ">
        <div className='scale-70'>
            <h1 className='text-2xl font-bold ' >Welcome {user?.fname}</h1>
        </div>
    <div className='flex gap-2 items-center justify-center'> 
    <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger>
    <Avatar className='cursor-pointer size-10' >
  <AvatarImage src={user?.photo?.url} className='' size=''/>
  <AvatarFallback className='font-semibold text-xl'>{user?.fname?.slice(0,1).toUpperCase()}{user?.lname?.slice(0,1).toUpperCase()}</AvatarFallback>
</Avatar>
</DialogTrigger>
<DialogContent className='h-60'>
   <div className='flex items-center gap-5  mt-3'>
    <div className='flex flex-col space-y-2 items-center'>
    <Avatar className='cursor-pointer size-24'>
  <AvatarImage src={user?.photo?.url} className='' size=''/>

  <AvatarFallback className='font-semibold text-2xl'> {user?.fname?.slice(0,1).toUpperCase()}{user?.lname?.slice(0,1).toUpperCase()}</AvatarFallback>
</Avatar>
<h1 className='text-xs font-bold '>{`${user?.fname} ${user?.lname}`}</h1>
<h1 className='text-xs'>{user?.email}</h1>
    </div>
    <div className='flex flex-col items-start justify-center space-y-3'>
      <h1 className='text-xl font-extrabold'>Change Profile:--</h1>
      <div className='flex gap-2 items-center justify-center'>
      
      </div>
      <div className='flex gap-2 items-center justify-center'>
        <h1 className='text-xl font-bold'>Profile:</h1>
        <Input
  type="file"
  accept="image/*"
  onChange={(e) =>
    setInputData((prev) => ({
      ...prev,
      photo: e.target.files[0],
    }))
  }
/>
      </div>
      <Button
  className="cursor-pointer"
  onClick={handleUpdate}
  disabled={isLoading}
>
        {
          isLoading ? <Loader2 className='animated-spin'/> : "Update"
        }
  
</Button>

    </div>
   </div>
</DialogContent>
     </Dialog>
<div className='flex flex-col items-start justify-center '>
<h1 className='text-xs font-bold '>{`${user?.fname} ${user?.lname}`}</h1>
<h1 className='text-xs'>{user?.email}</h1>
</div>
<Button
 className='hover:bg-blue-500 bg-blue-300 text-sm cursor-pointer'
  variant='outline'
  onClick = {handleLogout}
  >Logout</Button>
    </div>
    </div>
  )
}

export default UserNavbar
