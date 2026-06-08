import { useSelector } from "react-redux";
import { AnonymousDashboard } from "./components/AnonymousDashboard.jsx";
import { AdminDashboard } from "./components/AdminDashboard.jsx";
import { UserDashboard } from "./components/UserDashboard.jsx";

const parseUserType = (token) => {
  if (!token) return "ANONYMOUS";
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.userType ?? "ANONYMOUS";
  } catch {
    return "ANONYMOUS";
  }
};

export const Main = () => {
  const token = useSelector((state) => state.loginInfo.token);
  const userType = parseUserType(token);

  return (
    <div>
      {userType === "ANONYMOUS" && <AnonymousDashboard />}
      {userType === "USER" && <UserDashboard />}
      {userType === "ADMIN" && <AdminDashboard />}
    </div>
  );
};
