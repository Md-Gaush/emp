import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import Dob from "@/utilities/Dob";
import Doj from "@/utilities/Doj";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import axios from "axios";
import { EMPLOYEE_API } from "@/utilities/Constant";
import { Loader2 } from "lucide-react";

const AddEmployees = () => {
  const navigate = useNavigate();
  const { departments } = useSelector((store) => store.department);
  const {slots} = useSelector((store)=>store.slot);
  const [isLoading, setIsLoading] = useState(false);

  const [empInfo, setEmpInfo] = useState({
    empId: "",
    salary:"",
    fname: "",
    lname: "",
    department: "",
    email: "",
    phone: "",
    country: "",
    state: "",
    city: "",
    dob: "",
    doj: "",
    shift:"",
    address: "",
    password: "",
    cpassword: "",
    active: true,
  });
  const [photo, setPhoto] = useState(null);
  const [document, setDocument] = useState(null);

  const { id } = useParams();
  const isEdit = Boolean(id);

  const handleEmpInfoChange = (e) => {
    const { name, value } = e.target;
    setEmpInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDepartmentChange = (value) => {
    setEmpInfo((prev) => ({
      ...prev,
      department: value,
    }));
  };
  const handleSlotChange = (value) => {
    setEmpInfo((prev) => ({
      ...prev,
      shift: value,
    }));
  };

  const handleEmpInfoSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("empId", empInfo.empId);
    formData.append("salary", empInfo.salary);
    formData.append("fname", empInfo.fname);
    formData.append("lname", empInfo.lname);
    formData.append("department", empInfo.department);
    formData.append("email", empInfo.email);
    formData.append("phone", empInfo.phone);
    formData.append("country", empInfo.country);
    formData.append("state", empInfo.state);
    formData.append("city", empInfo.city);
    formData.append("dob", empInfo.dob);
    formData.append("doj", empInfo.doj);
    formData.append("address", empInfo.address);
    formData.append("active", empInfo.active);
    formData.append("shift", empInfo.shift);
    // photo → only if selected
    if (photo) {
      formData.append("photo", photo);
    }
    // document → only if selected
    if (document) {
      formData.append("document", document);
    }

    // password → only if user typed
    if (empInfo.password && empInfo.cpassword) {
      formData.append("password", empInfo.password);
      formData.append("cpassword", empInfo.cpassword);
    }

    try {
      setIsLoading(true);
      const url = isEdit
        ? `${EMPLOYEE_API}/update/${id}`
        : `${EMPLOYEE_API}/createEmp`;
      const method = isEdit ? "put" : "post";
      const res = await axios[method](url, formData, {
        withCredentials: true,
      });
      toast.success(res?.data?.message);
      navigate(-1);
    } catch (error) {
      toast.error(error?.response?.data?.message);
      console.log(error);
    } finally {
      setIsLoading(false);
    }
   
  };



  // get single employee
  useEffect(() => {
    if (!id) return;
    const fetchEmployee = async () => {
      try {
        const res = await axios.get(`${EMPLOYEE_API}/getSingleEmployee/${id}`, {
          withCredentials: true,
        });
        const emp = res?.data?.data;
        setEmpInfo({
          empId: emp.empId || "",
          salary:emp.salary || "",
          fname: emp.fname || "",
          lname: emp.lname || "",
          department: emp.department?._id || emp.department || "",
          shift: emp.shift?._id || emp.shift || "",
          email: emp.email || "",
          phone: emp.phone || "",
          country: emp.country || "",
          state: emp.state || "",
          city: emp.city || "",
          dob: emp.dob || "",
          doj: emp.doj || "",
          address: emp.address || "",
          password: "",
          cpassword: "",
          active: emp.active ?? true,
        });

      } catch (error) {
        toast.error("Failed to load department");
      }
    };
    fetchEmployee();
  }, [id]);

  return (
    <>
      <Card className="flex flex-col ">
        <CardHeader>
          <CardTitle className="">
            <div className="flex items-center justify-between">
              <FaArrowLeft
                className="ml-5 text-2xl cursor-pointer"
                onClick={() => navigate(-1)}
              />
              <h1 className="text-2xl font-semibold">Add Employee</h1>
              <h1></h1>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1">
          <form onSubmit={handleEmpInfoSubmit}>
            <div className="flex flex-col space-y-5 mx-3">

            <div className="grid grid-cols-2 gap-5 ">
            <div className="grid gap-2">
                <Label htmlFor="id">Emp ID</Label>
                <Input
                  id="id"
                  type="text"
                  placeholder="Enter Your EmpID "
                  required
                  name="empId"
                  value={empInfo.empId}
                  onChange={handleEmpInfoChange}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="salary">Salary</Label>
                <Input
                  id="salary"
                  type="number"
                  placeholder="Enter Salary"
                  required
                  name="salary"
                  value={empInfo.salary}
                  onChange={handleEmpInfoChange}
                />
              </div>
             </div>
            

              <div className="grid grid-cols-2 gap-5 ">
                <div className="grid gap-2">
                  <Label htmlFor="fname">First Name</Label>
                  <Input
                    id="fname"
                    type="text"
                    placeholder="Enter First Name"
                    required
                    name="fname"
                    value={empInfo.fname}
                    onChange={handleEmpInfoChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="lname">Last Name</Label>
                  <Input
                    id="lname"
                    type="text"
                    placeholder="Enter Last Name"
                    required
                    name="lname"
                    value={empInfo.lname}
                    onChange={handleEmpInfoChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5 ">
                <div className="grid gap-2">
                  <Label htmlFor="dep">Department</Label>
                  <Select
                    value={empInfo.department}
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
                          disabled={!dept.active} // 🔒 disable inactive
                          className={
                            !dept.active
                              ? "opacity-50 cursor-not-allowed"
                              : "cursor-pointer"
                          }
                        >
                          {dept.departmentName}
                          {!dept.active && " (Inactive)"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="xyz@gmail.com"
                    required
                    name="email"
                    value={empInfo.email}
                    onChange={handleEmpInfoChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5 ">
                <div className="grid gap-2">
                  <Label htmlFor="num">Mobile Number</Label>
                  <Input
                    id="num"
                    type="tel"
                    placeholder="Enter Phone Number"
                    required
                    name="phone"
                    value={empInfo.phone}
                    onChange={handleEmpInfoChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="country">country</Label>
                  <Input
                    id="country"
                    type="text"
                    placeholder="Enter your country"
                    required
                    name="country"
                    value={empInfo.country}
                    onChange={handleEmpInfoChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5 ">
                <div className="grid gap-2">
                  <Label htmlFor="state">State</Label>
                  <Input
                    id="state"
                    type="text"
                    placeholder="Enter your State"
                    required
                    name="state"
                    value={empInfo.state}
                    onChange={handleEmpInfoChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    type="text"
                    placeholder="Enter your City"
                    required
                    name="city"
                    value={empInfo.city}
                    onChange={handleEmpInfoChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5 ">
                <div className="grid gap-2">
                 
                  <Label htmlFor="dob">Date Of Birth</Label>
                  <Input 
                  id="dob"
                   name="dob"
                  type='date'
                  value={empInfo.dob}
                  onChange={handleEmpInfoChange}
                  />
                </div>
                <div className="grid gap-2">
                  {/* <Doj empInfo={empInfo} setEmpInfo={setEmpInfo} /> */}
                  <Label htmlFor="doj">Date Of Joining</Label>
                  <Input 
                  id="doj"
                   name="doj"
                  type='date'
                  value={empInfo.doj}
                  onChange={handleEmpInfoChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5 items-start">
                <div className="grid gap-2">
                  <Label htmlFor="photo">Photo</Label>
                  <Input
                    id="photo"
                    type="file"
                    accept="image/*"
                    required={!isEdit}
                    onChange={(e) => setPhoto(e.target.files[0])}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="addr">Address</Label>
                  <Textarea
                    placeholder="Enter your address"
                    name="address"
                    value={empInfo.address}
                    onChange={handleEmpInfoChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5 ">
                <div className="grid gap-2">
                  <Label htmlFor="pass">password</Label>
                  <Input
                    id="pass"
                    type="password"
                    placeholder="Enter Your Password"
                    required={!isEdit}
                    name="password"
                    value={empInfo.password}
                    onChange={handleEmpInfoChange}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="Cpass">Confirm Password</Label>
                  <Input
                    id="Cpass"
                    type="password"
                    placeholder="Enter your password"
                    required={!isEdit}
                    name="cpassword"
                    value={empInfo.cpassword}
                    onChange={handleEmpInfoChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5 ">
                <div className="grid gap-2">
                  <Label htmlFor="doc">Document</Label>
                  <Input
                    id="doc"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    required={!isEdit}
                    onChange={(e) => setDocument(e.target.files[0])}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="dep">Shift</Label>
                  <Select
                    value={empInfo.shift}
                    onValueChange={handleSlotChange}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Shift" />
                    </SelectTrigger>
                    <SelectContent>
                      {slots.map((slot) => (
                        <SelectItem
                          key={slot._id}
                          value={slot._id}
                          disabled={!slot.active} // 🔒 disable inactive
                          className={
                            !slot.active
                              ? "opacity-50 cursor-not-allowed"
                              : "cursor-pointer"
                          }
                        >
                          {`${slot.startTime}-${slot.endTime}`}
                          {!slot.active && " (Inactive)"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Radio Button */}
              <div className="grid gap-2 ">
                <Label className="text-xl">Status</Label>

                <RadioGroup
                  className="flex gap-6"
                  value={empInfo.active ? "true" : "false"}
                  onValueChange={(value) =>
                    setEmpInfo((prev) => ({
                      ...prev,
                      active: value === "true",
                    }))
                  }
                >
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

              <Button
                className="cursor-pointer"
                type="submit"
                disabled={isLoading}
              >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isLoading ? "Please wait..." : "Submit"}
              </Button>

            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
};

export default AddEmployees;
