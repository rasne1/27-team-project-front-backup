import { useEffect, useState } from "react";
import styles from "./css/adminApproval.module.css";
import { fetchWrapper } from "../login/utils/fetchWrapper";

const AdminApproval = () => {
  const [registList, setRegistList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const currentIp = window.location.hostname;

  const fetchRegistList = async () => {
    setIsLoading(true);
    try {
      const result = await fetchWrapper.get(
        `http://${currentIp}:8080/api/admin/management/regist-list`,
      );

      setRegistList(result?.registList || result || []);
    } catch (error) {
      console.error("목록 조회 중 찐빠 발생:", error);
      alert(
        error.response?.message || "가입 대기 목록을 불러오는 데 실패했습니다.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistList();
  }, []);

  const handleApprove = async (arPkId, admName) => {
    if (!window.confirm(`${admName} 관리자의 가입 요청을 승인하시겠습니까?`))
      return;

    try {
      await fetchWrapper.post(
        `http://${currentIp}:8080/api/admin/management/approve/${arPkId}`,
      );
      fetchRegistList();
    } catch (error) {
      alert(error.response || "승인 처리 중 오류가 발생했습니다.");
    }
  };

  const handleReject = async (arPkId, admName) => {
    if (!window.confirm(`${admName} 관리자의 가입 요청을 거부하시겠습니까?`))
      return;

    try {
      await fetchWrapper.post(
        `http://${currentIp}:8080/api/admin/management/reject/${arPkId}`,
      );
      fetchRegistList();
    } catch (error) {
      alert(error.response || "거부 처리 중 오류가 발생했습니다.");
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>신규 관리자 가입 승인 대기열 콘솔</h2>

      {isLoading ? (
        <div className={styles.loading}>데이터 로딩 중...</div>
      ) : registList.length === 0 ? (
        <div className={styles.empty}>
          현재 승인 대기 중인 관리자 신청 건이 없습니다.
        </div>
      ) : (
        <table className={styles.approvalTable}>
          <thead>
            <tr>
              <th>관리자 PKID</th>
              <th>신청 일시</th>
              <th>ID</th>
              <th>이름</th>
              <th>이메일</th>
              <th>회사명</th>
              <th className={styles.textCenter}>가입 관리 액션</th>
            </tr>
          </thead>
          <tbody>
            {registList.map((admin) => (
              <tr key={admin.admPkId}>
                <td className={styles.pkId}>{admin.admPkId}</td>
                <td className={styles.date}>{admin.arReqDate}</td>
                <td className={styles.boldText}>{admin.admId}</td>
                <td>{admin.admName}</td>
                <td className={styles.email}>{admin.admEmail}</td>
                <td>
                  <span className={styles.badge}>
                    {admin.admCompanyName || "미지정"}
                  </span>
                </td>
                <td className={styles.textCenter}>
                  <button
                    onClick={() => handleApprove(admin.arPkId, admin.admName)}
                    className={styles.btnApprove}
                  >
                    승인
                  </button>
                  <button
                    onClick={() => handleReject(admin.arPkId, admin.admName)}
                    className={styles.btnReject}
                  >
                    거부
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminApproval;
