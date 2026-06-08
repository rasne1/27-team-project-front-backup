import { Link } from "react-router-dom";
import style from "./css/NotFound.module.css";

export const NotFoundView = () => {
  return (
    <div className={style.container}>
      <div className={style.errorCard}>
        <h1 className={style.errorCode}>404</h1>

        <div className={style.textGroup}>
          <h3 className={style.title}>요청하신 페이지를 찾을 수 없습니다.</h3>
          <p className={style.description}>
            방문하시려는 페이지의 주소가 잘못 입력되었거나,
            <br />
            변경 혹은 삭제되어 현재 접근할 수 없습니다.
          </p>
        </div>

        <Link to="/" className={style.homeBtn}>
          메인 페이지로 이동
        </Link>
      </div>
    </div>
  );
};

export default NotFoundView;
