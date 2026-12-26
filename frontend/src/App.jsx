import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./Layout";
import Dashboard from "./components/admin/Dashboard";
import Employees from "./components/admin/Employees";
import AddEmployees from "./components/admin/AddEmployees";
import Department from "./components/admin/Department";
import AddDepartment from "./components/admin/AddDepartment";
import Shift from "./components/admin/Shift";
import AddShift from "./components/admin/AddShift";
import Report from "./components/report/Report";
import SignUp from "./components/admin/SignUp";
import ProtectedRoute from "./components/admin/ProtectedRoute";
import { UserLayout } from "./components/user/UserLayout";
import ProtectedUserRoute from "./components/user/ProtectedUserRoute";
import UserDashboard from "./components/user/UserDashboard";
import MonthlyWork from "./components/user/MonthlyWork";
import ApplyLeaves from "./components/user/ApplyLeaves";
import MyLeave from "./components/user/MyLeave";
import AttendanceList from "./components/admin/AttendanceList";
import DetailEmpolyess from "./components/admin/DetailEmpolyess";
import UserSalarySlip from "./components/user/UserSalarySlip";



function App() {
  

  return (
    <BrowserRouter>
      <Routes>
        {/* Public route */}
        <Route path="/" element={<SignUp />}  />

       {/* Protected routes for User */}
       <Route element={<ProtectedUserRoute/>}>
        <Route path="/user" element={<UserLayout />} >
        <Route index element={<UserDashboard/>} />
        <Route path="work" element={<MonthlyWork />}> </Route>
        <Route path="download-pdf" element={<UserSalarySlip />} />
   
        <Route path ='apply' element ={<ApplyLeaves/>}/>
        <Route path ='leave' element ={<MyLeave/>}/>
        </Route>
        </Route>
      
        {/* Protected routes for Admin*/}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="employees" element={<Employees />} />
            <Route path="employees/add-employees" element={<AddEmployees />} />
            <Route path="employees/add-employees/:id" element={<AddEmployees />} />
            <Route path="employees/details/:id" element={<DetailEmpolyess />} />
            <Route path="department" element={<Department />} />
            <Route path="department/add-department" element={<AddDepartment />} />
            <Route path="department/add-department/:id" element={<AddDepartment />} />
            
            <Route path="shift" element={<Shift />} />
            <Route path="shift/add-shift" element={<AddShift />} />
            <Route path="shift/add-shift/:id" element={<AddShift />} />
            <Route path="report" element={<Report />} />
            <Route path="attendance" element={<AttendanceList />} />
          </Route>
        </Route>
    
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
