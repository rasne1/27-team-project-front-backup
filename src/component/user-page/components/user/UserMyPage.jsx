import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { userFetchMyInfo } from "../../../../https/user/userFetch";
import { UserMyPageView } from "./component/UserMyPageView.jsx";
import { UserMyPageEdit } from "./component/UserMyPageEdit.jsx";
import styles from "../../css/userPage.module.css";

const UserMyPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isForcePasswordChange = searchParams.get("forcePassword") === "Y";

  const [isLoading, setIsLoading] = useState(true);
  const [isEdit, setIsEdit] = useState(false);
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    if (isForcePasswordChange) {
      setIsEdit(true);
      setIsLoading(false);
      return;
    }
    const loadMyInfo = async () => {
      setIsLoading(true);
      try {
        const result = await userFetchMyInfo();
        console.log("result", result);
        if (result.errors || !result.body) {
          alert(result.errors || "내 정보를 찾을 수 없습니다.");
          return;
        }
        setUserInfo(result.body);
      } finally {
        setIsLoading(false);
      }
    };
    loadMyInfo();
  }, [isForcePasswordChange]);

  const handleEditComplete = (updatedInfo) => {
    if (updatedInfo) setUserInfo(updatedInfo);
    setIsEdit(false);
  };

  if (isLoading) return <div className={styles.loading}>불러오는 중...</div>;

  return isEdit ? (
    <UserMyPageEdit
      userInfo={userInfo}
      isForcePasswordChange={isForcePasswordChange}
      onCancel={() => setIsEdit(false)}
      onComplete={handleEditComplete}
      navigate={navigate}
    />
  ) : (
    <UserMyPageView userInfo={userInfo} onEdit={() => setIsEdit(true)} />
  );
};

export default UserMyPage;
