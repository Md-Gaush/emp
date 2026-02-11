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
import { LEAVE_API, Leaves } from "@/utilities/Constant";
import toast from "react-hot-toast";
import axios from "axios";

const MyLeave = () => {
  const [leaves, setLeaves] = useState([]);

  

  const cancelLeave = async (leaveId) => {
    try {
      const res = await axios.put(
        `${LEAVE_API}/cancel/${leaveId}`,
        {},
        { withCredentials: true }
      );
      toast.success(res?.data?.message);
      setLeaves((prev) => prev.filter((l) => l._id !== leaveId));
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
  };

  const getMyLeave = async () => {
    try {
      const res = await axios.get(`${LEAVE_API}/myleave`, {
        withCredentials: true,
      });
      console.log("yahi dekhna hai", res?.data);
      setLeaves(res.data.leaves);
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
  };
  
  // calculate Days
  const calculateDays = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);

    const diffTime = endDate - startDate;
    // console.log("ye dekho",diffTime)
    const diffDays = diffTime / (1000 * 60 * 60 * 24);
  
    return diffDays + 1; // inclusive
  };
  const getUsedLeaveDays = (type) => {
    return leaves
      .filter(
        (l) =>
          l.leave?.toLowerCase() === type?.toLowerCase() &&
          l.status === "accepted"
         
      )
      .reduce((total, l) => {
        console.log("check",calculateDays(l.start, l.end))
        return total + calculateDays(l.start, l.end);
      }, 0);
  };
  

  useEffect(() => {
    getMyLeave();
  }, []);

  return (
    <div className="flex flex-col gap-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">My Leaves Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Leave Name</TableHead>
                <TableHead className="text-right">Orignal Allocation</TableHead>
                <TableHead className="text-right">Current Allocation</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
  {Leaves.map((leave) => {
    const usedDays = getUsedLeaveDays(leave.type);
    // console.log("leave.duration",typeof(leave.duration))
    
    const remaining = leave.duration - usedDays;
    console.log("remaining",remaining)

    return (
      <TableRow key={leave.type}>
        <TableCell className="font-medium">
          {leave.type.charAt(0).toUpperCase() + leave.type.slice(1)}
        </TableCell>

        <TableCell className="text-right">
          {leave.duration}
        </TableCell>

        <TableCell className="text-right">
         { console.log("yaha",remaining)}
          {remaining }
        </TableCell>
      </TableRow>
    );
  })}
</TableBody>

          </Table>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Current Request</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Start Date</TableHead>
                <TableHead className="text-right">End Date</TableHead>
                <TableHead className="text-right">Leave Type</TableHead>
                <TableHead className="text-right">Date Request</TableHead>
                <TableHead className="text-right">Approved</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaves.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-gray-500">
                    You have not applied for any leave
                  </TableCell>
                </TableRow>
              ) : (
                leaves.map((leave) => (
                  <TableRow key={leave._id}>
                    <TableCell className="font-medium">
                      {new Date(leave.start).toLocaleDateString()}
                    </TableCell>

                    <TableCell className="text-right">
                      {new Date(leave.end).toLocaleDateString()}
                    </TableCell>

                    <TableCell className="text-right capitalize">
                      {leave.leave}
                    </TableCell>

                    <TableCell className="text-right">
                      {new Date(leave.createdAt).toLocaleDateString()}
                    </TableCell>

                    <TableCell className="text-right">{leave.status}</TableCell>

                    <TableCell className="text-right">
                      {leave.status === "pending" ? (
                        <button
                          onClick={() => cancelLeave(leave._id)}
                          className="text-red-500 hover:underline"
                        >
                          Cancel
                        </button>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default MyLeave;
