import React, { useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from './components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
  } from "@/components/ui/dialog"
  import { Input } from "@/components/ui/input"
import { useDispatch, useSelector } from 'react-redux'
import { ADMIN_API } from './utilities/Constant'
import toast from 'react-hot-toast'
import axios from 'axios'
import { Loader2 } from 'lucide-react'
import { logoutAdmin, setAdmin } from './redux/AdminSlice'

const Navbar = () => {
  const {admin} = useSelector((store)=>store.admin)
  const [isLoading,setIsLoading] = useState(false)

  const [inputData, setInputData] = useState({
    name: admin?.name || "",
    photo: null,
  });
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch()

   // update 
   const handleUpdateProfile = async () => {
    setIsLoading(true)
    try {
      const formData = new FormData();
      formData.append("name", inputData.name);
      if (inputData.photo) {
        formData.append("photo", inputData.photo);
      }
  
      const res = await axios.put(
       `${ADMIN_API}/updateAdmin`,
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
  
      toast.success(res?.data?.message);

      setOpen(false);
      dispatch(setAdmin(res?.data?. data))
    } catch (error) {
      console.log("yahi error",error)
      toast.error(error?.response?.data?.message || "Update failed");
    }finally{
      setIsLoading(false)
    }
  };

  // logOut 
  const handleLogout = async() =>{
    try {
      const res = await axios.get(`${ADMIN_API}/logout`,{
        withCredentials:true
      })
      toast.success(res?.data?.message)
      dispatch(logoutAdmin())
    } catch (error) {
      console.log(error)
      toast.error(error?.response?.data?.message)
    }
  }
  

  return (
    <div className="h-full flex items-center justify-between mx-6 ">
        <div className='scale-70'>
            <h1 className='text-2xl font-bold ' >Employee Management</h1>
        </div>
    <div className='flex gap-2 items-center justify-center'> 
    <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger>
    <Avatar className='cursor-pointer size-10' >
  <AvatarImage src={admin?.photo?.url} className='' size=''/>
  <AvatarFallback className='font-semibold text-xl'> {admin?.name?.slice(0, 2).toUpperCase()}</AvatarFallback>
</Avatar>
</DialogTrigger>
<DialogContent className='h-60'>
   <div className='flex items-center gap-5  mt-3'>
    <div className='flex flex-col space-y-2'>
    <Avatar className='cursor-pointer size-24'>
  <AvatarImage src={admin?.photo?.url} className='' size=''/>

  <AvatarFallback className='font-semibold text-2xl'> {admin?.name?.slice(0, 2).toUpperCase()}</AvatarFallback>
</Avatar>
<h1 className='text-xs font-bold ml-9'>{admin?.name}</h1>
<h1 className='text-xs'>{admin?.email}</h1>
    </div>
    <div className='flex flex-col items-start justify-center space-y-3'>
      <h1 className='text-xl font-extrabold'>Change Profile:--</h1>
      <div className='flex gap-2 items-center justify-center'>
        <h1 className='text-xl font-semibold'>Name:</h1>
        <Input
  type="text"
  value={inputData.name}
  onChange={(e) =>
    setInputData((prev) => ({
      ...prev,
      name: e.target.value,
    }))
  }
/>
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
      <Button className="cursor-pointer" onClick={handleUpdateProfile}>
        {
          isLoading ? <Loader2 className='animated-spin'/> : "Update"
        }
  
</Button>

    </div>
   </div>
</DialogContent>
     </Dialog>
<div className='flex flex-col items-start justify-center '>
    <h1 className='text-sm'>{admin?.name}</h1>
    <p className='text-xs'>{admin?.email}</p>
</div>
<Button
 className='hover:bg-blue-500 bg-blue-300 text-sm cursor-pointer'
  variant='outline'
  onClick={handleLogout}
  >Logout</Button>
    </div>
    </div>
  )
}

export default Navbar