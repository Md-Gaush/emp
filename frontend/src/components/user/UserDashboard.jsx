import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { useSelector } from "react-redux";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

const UserDashboard = () => {
  const { user } = useSelector((store) => store.User);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    setCurrentTime(`${hours}:${minutes}`);
  }, []);
  return (
    <div className="flex flex-col gap-2">
      <Card>
        <CardHeader>
          <CardTitle>Welcome</CardTitle>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="">Department</TableHead>
                  <TableHead className="">Employee Id</TableHead>
                  <TableHead className="">Employee Name</TableHead>
                  <TableHead className="text-right">Shift</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableCell>{user?.department?.departmentName}</TableCell>
                <TableCell>{user?.empId}</TableCell>
                <TableCell>{`${user?.fname} ${user?.lname}`}</TableCell>
                <TableCell className="text-right">{`${user?.shift?.startTime} - ${user?.shift?.endTime}`}</TableCell>
              </TableBody>
            </Table>
          </CardContent>
        </CardHeader>
      </Card>
      <Card className="">
        <CardContent>
          <div className="grid grid-cols-2 gap-5">
            <div className="grid gap-5">
              <Label htmlFor="startTime">Start Time</Label>
              <Input
                id="startTime"
                type="time"
                name="startTime"
                onChange={() => {}}
                required
              />
              <Button className="cursor-pointer">Start</Button>
            </div>

            <div className="grid gap-5">
              <Label htmlFor="endTime">End Time</Label>
              <Input id="endTime" type="time" name="endTime" required />
              <Button className="cursor-pointer">End</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserDashboard;
