import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";



const ProtectedRoute = () => {
  const { admin, isAuthenticated } = useSelector((store) => store.admin);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (admin?.email !== "lucky@example.com") {
    return <Navigate to="/user" replace />;
  }

  return <Outlet />;
};


export default ProtectedRoute;
