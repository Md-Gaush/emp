import React from 'react'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '../ui/table'
import { FaRegEdit } from 'react-icons/fa'
import { AiTwotoneDelete } from 'react-icons/ai'
import useGetAllSlot from '@/Hooks/useGetAllSlot'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import toast from 'react-hot-toast'
import { TIMESLOT_API } from '@/utilities/Constant'
import { removeSlots } from '@/redux/TimeSlotSlice'
import { Badge } from '../ui/badge'

const Shift = () => {
  useGetAllSlot()
   const {slots} = useSelector((store)=>store.slot)
    const navigate = useNavigate()
    const dispatch = useDispatch()
    

    // detete shift
  const deletedShift = async(id)=>{
    try {
      const res = await axios.delete(`${TIMESLOT_API}/delete/${id}`)
      console.log("deleted shift",res?.data)
      toast.success(res?.data?.message)
      dispatch(removeSlots(id))
    } catch (error) {
      console.log(error)
      toast.error(error?.response?.data?.message )
    }
  }

    
  return (
    <>
    <Card>
        <CardHeader>
            <CardTitle className='text-xl'>Shift</CardTitle>
            <CardAction className='' >
                <Button onClick={()=>navigate('add-shift')} className='cursor-pointer'><span className='text-3xl text-center '>+</span> Add Shift</Button>
            </CardAction>
        </CardHeader>
        <CardContent>
        <Table>
  <TableCaption>A list of your Shift.</TableCaption>
  <TableHeader>
    <TableRow>
    
      <TableHead >Department Name</TableHead>
      <TableHead >Start Time</TableHead>
      <TableHead >End Time</TableHead>
      <TableHead >Status</TableHead>
      <TableHead className="text-right">Action</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {
      slots.map((slot)=>(
        <TableRow key={slot?._id}>
     
        <TableCell >{slot?.department?.departmentName}</TableCell>
        <TableCell >{slot?.startTime}</TableCell>
        <TableCell >{slot?.endTime}</TableCell>
        <TableCell>{slot.active ? (<Badge variant="secondary" className='bg-green-500'>Active</Badge>) : (<Badge variant="secondary" className='bg-red-500'>In-Active</Badge>)}</TableCell>
        {/* <TableCell>Active</TableCell> */}
        <TableCell className="text-right space-x-2">
        <FaRegEdit className="inline-block text-xl cursor-pointer text-green-500" 
         onClick={()=>navigate(`add-shift/${slot?._id}`)}
         />

          <AiTwotoneDelete className="inline-block text-xl cursor-pointer text-red-600"
            onClick={()=>deletedShift(slot?._id)}
          />
           </TableCell>
           </TableRow>
      ))
    }
       

          </TableBody>
        </Table>

        </CardContent>
       
     </Card>
    </>
  )
}

export default Shift