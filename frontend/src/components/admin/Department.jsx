import React, { useEffect } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useNavigate } from "react-router-dom";
import { FaRegEdit } from "react-icons/fa";
import { AiTwotoneDelete } from "react-icons/ai";
import { useDispatch, useSelector } from "react-redux";
import { DEPARTMENT_API } from "@/utilities/Constant";
import axios from "axios";
import toast from "react-hot-toast";
import { removeDepartment } from "@/redux/DeptSlice";
import useGetAllDept from "@/Hooks/UseGetAllDept";
import { Badge } from "../ui/badge";

const Department = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { departments } = useSelector((store) => store.department);
  console.log("yahi wala", departments);
  useGetAllDept()

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`${DEPARTMENT_API}/deleteDept/${id}`, {
        withCredentials: true,
      });
      toast.success(res.data.message);
      dispatch(removeDepartment(id));
    } catch (error) {
      toast.error(error?.response?.data?.message || "Delete failed");
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Departments</CardTitle>
          <CardAction className="">
            <Button
              onClick={() => navigate("add-department")}
              className="cursor-pointer"
            >
              <span className="text-3xl text-center ">+</span> Add Department
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Table>
            <TableCaption>A list of your Department.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Department Id</TableHead>
                <TableHead>Department Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {departments.map((dept) => (
                <TableRow key={dept._id}>
                  
                  <TableCell>{dept.departmentId}</TableCell>
                  <TableCell>{dept.departmentName}</TableCell>
                  <TableCell>{dept.active ? (<Badge variant="secondary" className='bg-green-500'>Active</Badge>) : (<Badge variant="secondary" className='bg-red-500'>In-Active</Badge>)}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <FaRegEdit
                      className="inline-block text-xl cursor-pointer text-green-500"
                      onClick={() => navigate(`add-department/${dept._id}`)}
                    />
                    <AiTwotoneDelete
                      className="inline-block text-xl cursor-pointer text-red-600"
                      onClick={() => handleDelete(dept._id)}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
};

export default Department;
