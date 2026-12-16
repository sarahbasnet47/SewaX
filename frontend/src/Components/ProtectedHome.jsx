import { Navigate } from "react-router-dom";
import Landing from "./Landing";

const ProtectedHome = () => {
  const storedUser = localStorage.getItem("user");

  if (!storedUser) {
    return <Navigate to="/login" replace />;
  }

  try {
    const user = JSON.parse(storedUser);

    if (!user || !user.role) {
      return <Navigate to="/login" replace />;
    }

    return <Landing />;
  } catch {
    return <Navigate to="/login" replace />;
  }
};

export default ProtectedHome;
