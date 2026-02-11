import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { setAdmin } from "@/redux/AdminSlice";
import { setUser } from "@/redux/userSlice";
import { ADMIN_API, EMPLOYEE_API } from "@/utilities/Constant";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const { admin, isAuthenticated } = useSelector((state) => state.admin);

  const [loading, setLoading] = useState(false);

  const [loginInput, setLoginInput] = useState({
    email: "",
    password: "",
  });

 

  const changeHandler = (e, type) => {
    const { name, value } = e.target;
    type === "signup"
      ? setSignupInput({ ...signupInput, [name]: value })
      : setLoginInput({ ...loginInput, [name]: value });
  };

  // 🔐 LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
  
    try {
      const isAdmin = loginInput.email === "lucky@example.com";
      const API_URL = isAdmin
        ? `${ADMIN_API}/admin/login`
        : `${EMPLOYEE_API}/employee/login`;
  
      const res = await axios.post(API_URL, loginInput, {
        withCredentials: true,
      });
  
      toast.success(res.data.message);
  
      if (isAdmin) {
        dispatch(setAdmin(res.data.user));
        navigate("/admin", { replace: true });
      } else {
        dispatch(setUser(res.data.user));
        navigate("/user", { replace: true });
      }
      
  
      // ❌ NO navigate here
    } catch (error) {
      setLoading(false);
      toast.error(error?.response?.data?.message || "Login failed");
    }
  };
  
  
  
 


  return (
    <div className="flex items-center w-full justify-center h-screen">
      <div className="flex w-full max-w-sm flex-col gap-6">
       
          

          {/* LOGIN */}
         
            <Card>
              <CardHeader>
                <CardTitle>Login</CardTitle>
                <CardDescription>Login to your account</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                id='email'
                  placeholder="XYZ123@gmail.com"
                  name="email"
                  type="email"
                  pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
                  required
                  value={loginInput.email}
                  onChange={(e) => changeHandler(e, "login")}
                />
                </div>

                <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                id='password'
                  placeholder="Password"
                  name="password"
                  type='password'
                  value={loginInput.password}
                  onChange={(e) => changeHandler(e, "login")}
                />
                </div>

              </CardContent>
              <CardFooter>
                <Button onClick={handleLogin} disabled={loading} className='cursor-pointer w-fit'>
                  {loading ? <Loader2 className="animate-spin" /> : "Login"}
                </Button>
              </CardFooter>
            </Card>
        
      
      </div>
    </div>
  );
};

export default Login;
