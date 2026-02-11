import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import axios from "axios";
import { LEAVE_API } from "@/utilities/Constant";
import toast from "react-hot-toast";
import { MoreHorizontal } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";

const Report = () => {
  const [leaves, setLeaves] = useState([]);

  const getAllLeaves = async () => {
    try {
      const res = await axios.get(`${LEAVE_API}/allLeaves`, {
        withCredentials: true,
      });
      console.log("All Leaves", res?.data?.data);
      setLeaves(res?.data?.data);
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
  };
  useEffect(() => {
    getAllLeaves();
  }, []);

  // calculate dates
  const calculateDays = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);

    const diffTime = endDate - startDate;
    const diffDays = diffTime / (1000 * 60 * 60 * 24);

    return diffDays + 1; // ✅ inclusive
  };

  // leave Action
  const handleLeaveAction = async (leaveId, status) => {
    try {
      const res = await axios.put(
        `${LEAVE_API}/status/${leaveId}`,
        { status },
        { withCredentials: true }
      );
      toast.success(res?.data?.message);
      setLeaves((prev) =>
        prev.map((leave) =>
          leave._id === leaveId ? { ...leave, status } : leave
        )
      );
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Employee Leaves Details</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="">Dept</TableHead>

              <TableHead className="">Emp Name</TableHead>
              <TableHead className="">FROM DATE</TableHead>
              <TableHead className="">TO DATE</TableHead>
              <TableHead className="">TYPE</TableHead>
              <TableHead className="">DAYS</TableHead>
              <TableHead className="">STATUS</TableHead>
            </TableRow>
          </TableHeader>
          {leaves.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center text-gray-500">
                No One Apply For Leave
              </TableCell>
            </TableRow>
          ) : (
            leaves.map((leave) => (
              <TableRow key={leave?._id}>
                <TableCell>
                  {leave?.employee?.department?.departmentName}
                </TableCell>
                <TableCell>{`${leave.employee?.fname} ${leave.employee?.lname}`}</TableCell>
                <TableCell>
                 
                  {new Date(leave.start).toLocaleDateString()}
                </TableCell>
                <TableCell>
                
                  {new Date(leave.end).toLocaleDateString()}
                </TableCell>
              <TableCell>{ leave.leave}</TableCell>
                <TableCell> {calculateDays(leave.start, leave.end)}</TableCell>
                <TableCell>
                  {" "}
                  <span
                    className={`px-2 py-1 text-center rounded text-white
  ${leave.status === "pending" && "bg-yellow-500"}
  ${leave.status === "accepted" && "bg-green-500"}
  ${leave.status === "rejected" && "bg-red-500"}
`}
                  >
                    {leave.status}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <Popover>
                    <PopoverTrigger className="cursor-pointer">
                      <MoreHorizontal />
                    </PopoverTrigger>
                    <PopoverContent className="w-32 space-y-2">
                      <button
                        onClick={() => handleLeaveAction(leave._id, "accepted")}
                        className="w-full text-sm bg-green-500 text-white py-1 rounded hover:bg-green-600"
                      >
                        Accept
                      </button>

                      <button
                        onClick={() => handleLeaveAction(leave._id, "rejected")}
                        className="w-full text-sm bg-red-500 text-white py-1 rounded hover:bg-red-600"
                      >
                        Reject
                      </button>
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </TableRow>
            ))
          )}
          <TableBody></TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default Report;
