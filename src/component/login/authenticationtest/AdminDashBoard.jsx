import { useEffect, useState } from "react";
import { fetchWrapper } from "../utils/fetchWrapper";

export const AdminDashboard = () => {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const getAdminData = async () => {
      try {
        const resText = await fetchWrapper.get(
          "http://localhost:8080/api/user/test/admin",
        );
        setMessage(resText); // 관리자 권한. 접속 계정: admintest
      } catch (error) {
        console.error("접근 거부됨", error);
      }
    };

    getAdminData();
  }, []);

  return (
    <div>
      <h2>관리자 대시보드</h2>
      <p>서버 응답: {message}</p>
    </div>
  );
};
