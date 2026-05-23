import styles from "./css/LoginModal.module.css";

import { AuthLayout } from "./layout/AuthLayout";

export const AdminIpAccessFailView = () => {
  return (
    <AuthLayout title="관리자 로그인">
      <h2 className={styles.notFoundUser}>
        접속하신 IP에서 접근하실 수 없습니다.
      </h2>
    </AuthLayout>
  );
};
