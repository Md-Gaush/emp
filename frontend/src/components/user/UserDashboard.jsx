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
import { useSelector } from "react-redux";
import { Button } from "../ui/button";
import axios from "axios";
import { ATTENDANCE_API, LEAVE_API } from "@/utilities/Constant";
import toast from "react-hot-toast";

/* ---------- DATE HELPER (timezone safe) ---------- */
const todayDate = () =>
  new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD

const UserDashboard = () => {
  const { user } = useSelector((store) => store.User);

  const [attendance, setAttendance] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeLeave, setActiveLeave] = useState(null);


  /* ---------- Fetch Attendance ---------- */
  const fetchAttendance = async () => {
    try {
      const res = await axios.get(
        `${ATTENDANCE_API}/today/attendance`,
        { withCredentials: true }
      );
      setAttendance(res?.data?.attendance || null);
    } catch (error) {
      console.log(error);
    }
  };

  /* ---------- Start Attendance ---------- */
  const handleStart = async () => {
    try {
      setLoading(true);
      const res = await axios.post(
        `${ATTENDANCE_API}/start`,
        {},
        { withCredentials: true }
      );
      toast.success(res?.data?.message);
      fetchAttendance(); // ✅ refresh
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  /* ---------- End Attendance ---------- */
  const handleEnd = async () => {
    try {
      setLoading(true);
      const res = await axios.post(
        `${ATTENDANCE_API}/end`,
        {},
        { withCredentials: true }
      );
      toast.success(res?.data?.message);
      fetchAttendance(); // ✅ refresh
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const fetcheLeaveDate = async () => {
    try {
      const res = await axios.get(`${LEAVE_API}/leave-date`, {
        withCredentials: true,
      });

      const leaves = res?.data?.leave || [];

      const today = new Date().toISOString().split("T")[0]
     

      const currentLeave = leaves.filter((l) => {
        const start = new Date(l.start).toISOString().split("T")[0]
        const end = new Date(l.end).toISOString().split("T")[0]

       

        return today >= start && today <= end;
      });

      setActiveLeave(currentLeave || null);
    } catch (error) {
      console.log("error hua", error);
    }
  };

  
console.log("yaha dekna hai leave",activeLeave)
  /* ---------- Load on Page Open ---------- */
  useEffect(() => {
    fetchAttendance();
    fetcheLeaveDate();
  }, []); // ✅ correct dependency

  return (
    <div className="flex flex-col gap-4">
      {/* ================= USER INFO ================= */}
      <Card>
        <CardHeader>
          <CardTitle>Welcome</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Department</TableHead>
                <TableHead>Employee Id</TableHead>
                <TableHead>Employee Name</TableHead>
                <TableHead className="text-right">Shift</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>{user?.department?.departmentName}</TableCell>
                <TableCell>{user?.empId}</TableCell>
                <TableCell>{`${user?.fname} ${user?.lname}`}</TableCell>
                <TableCell className="text-right">
                  {user?.shift?.startTime} - {user?.shift?.endTime}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
  
       {/* leave details */}
      {activeLeave?.length > 0 &&
  activeLeave.map((leave) => (
    <Card key={leave._id} className="border-red-400">
      <CardContent className="text-red-500 space-y-1">
        <p className="font-semibold">On Leave</p>
        <p className="font-semibold">{leave?.leave}</p>
        <p>
          {new Date(leave.start).toLocaleDateString()} -{" "}
          {new Date(leave.end).toLocaleDateString()}
        </p>
      </CardContent>
    </Card>
  ))}

      {/* ================= ATTENDANCE ================= */}
      <Card>
        <CardHeader>
          <CardTitle>
            Attendance (Date: {todayDate()})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6">
            {/* -------- START -------- */}
            <div className="grid gap-4">
              <div>
                <h1 className="text-xl">
                  Shift Start: {user?.shift?.startTime}
                </h1>
                <h1>
                  Start Time:{" "}
                  {attendance?.startTime || "Not Started"}{" "}
                  {attendance?.startStatus && (
                    <span className="ml-2 text-green-600">
                      ({attendance.startStatus})
                    </span>
                  )}
                </h1>
              </div>

              <Button
                onClick={handleStart}
                disabled={loading || attendance?.startTime}
                className='cursor-pointer'
              >
                Start
              </Button>
            </div>

            {/* -------- END -------- */}
            <div className="grid gap-4">
              <div>
                <h1 className="text-xl">
                  Shift End: {user?.shift?.endTime}
                </h1>
                <h1>
                  End Time:{" "}
                  {attendance?.endTime || "Working"}
                  {attendance?.endStatus && (
                    <span className="ml-2 text-green-600">
                      ({attendance.endStatus})
                    </span>
                     )}
                </h1>
              </div>

              <Button
                onClick={handleEnd}
                disabled={loading || !attendance?.startTime || attendance?.endTime}
                className='cursor-pointer'
              >
                End
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      
    </div>
  );
};

export default UserDashboard;
