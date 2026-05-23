// 로그인 아이콘 제작자: Pixel perfect - Flaticon https://www.flaticon.com/kr/free-icon/enter_1828395?term=로그인&page=1&position=7&origin=search&related_id=1828395
// 개인 아이콘 제작자: Anggara - Flaticon https://www.flaticon.com/kr/free-icon/account_12102111?term=사용자&page=1&position=9&origin=search&related_id=12102111
// 로그인 아이콘 제작자: Pixel perfect - Flaticon https://www.flaticon.com/kr/free-icon/enter_1828395?term=로그인&page=1&position=7&origin=search&related_id=1828395
// 로그 아웃 아이콘 제작자: inkubators - Flaticon https://www.flaticon.com/kr/free-icon/sign-out_7747974?term=로그아웃&page=1&position=3&origin=search&related_id=7747974
// 메뉴 열기 아이콘 제작자: Pixel perfect - Flaticon https://www.flaticon.com/kr/free-icon/menu_1828859?term=메뉴&page=1&position=1&origin=search&related_id=1828859
// 닫기 아이콘 제작자: hqrloveq - Flaticon https://www.flaticon.com/kr/free-icon/cancel_5305693?term=취소&page=1&position=9&origin=search&related_id=5305693

import "./css/header.css";
import logoImg from "./image/logo.png";
import userImg from "./image/user.png";
import logoutImg from "./image/logout.png";
import menuImg from "./image/menu.png";
import cancelImg from "./image/cancle.png";
import { useDispatch, useSelector } from "react-redux";
import { uiActions } from "../../toolkit/slices/uiSlice.js";
import { Link } from "react-router-dom";
import { loginPageActions } from "../../toolkit/slices/loginPageSlice.js";

export const Header = () => {
  //   const user = useSelector((state) => state.user.users);
  const token = useSelector((state) => state.user.token);
  const asideToggle = useSelector((state) => state.ui.asideToggle);
  const menuList = useSelector((state) => state.ui.menu);
  const dispatch = useDispatch();

  const onClickMenuHandler = () => {
    dispatch(uiActions.changeAsideToggle());
  };

  const onClickAdminLoginHandler = async () => {
    try {
      const currentIp = window.location.hostname;
      const response = await fetch(
        `http://${currentIp}:8080/api/admin/checkIp`,
      );
      const result = await response.json();

      if (result.isAllowed) {
        dispatch(loginPageActions.openModal("ADMIN"));
      } else {
        dispatch(loginPageActions.openModal("ADMIN_IP_ACCESS_FAIL"));
      }
    } catch (error) {
      alert("IP 검증을 할 수 없습니다.", error.message);
      dispatch(loginPageActions.openModal("NOT_FOUND_USER"));
    }
  };

  const onClickUserLoginHandler = (e) => {
    e.preventDefault();
    dispatch(loginPageActions.openModal("LOGIN"));
  };

  const rootItem = menuList.find(
    (item) => item.parentId === null || item.parentId === "",
  );
  const topMenu = rootItem
    ? menuList.filter((item) => item.parentId === rootItem.id)
    : [];

  // TODO 환경변수로 관리하도록 리펙토링
  return (
    <>
      <header>
        <div className="main-nav">
          <Link to="/">
            <img className="logo-img" src={logoImg} alt="logo 이미지" />
          </Link>
          {/*{topMenu.map((menu) => (*/}
          {/*  <Link key={menu.id} to={`/${generatePath(menu.name)}`}>*/}
          {/*    <div>{menu.name}</div>*/}
          {/*  </Link>*/}
          {/*))}*/}
          {/* TODO Header 여기 아래에 메뉴 등록 */}
          <Link to="">
            <div>메뉴</div>
          </Link>
        </div>
        <div className="user-info">
          {!token ? (
            <>
              <span
                className="cursor-pointer"
                onClick={onClickAdminLoginHandler}
              >
                관리자 로그인
              </span>
              <span
                className="cursor-pointer"
                onClick={onClickUserLoginHandler}
              >
                로그인
              </span>
              <Link to="/sign-up">
                <span>회원가입</span>
              </Link>
            </>
          ) : (
            <>
              <a
                href="https://www.flaticon.com/kr/free-icons/"
                title="로그인 아이콘"
              >
                <img className="user-img" src={userImg} alt="user 이미지" />
              </a>
              <div>
                <div>ㅇㅇㅇ님</div>
                <div>19:59</div>
              </div>
              <a href="#">
                <img
                  className="logout-img"
                  src={logoutImg}
                  alt="logout 이미지"
                />
              </a>
            </>
          )}

          <div onClick={onClickMenuHandler}>
            {!asideToggle ? (
              <img className="menu-img" src={menuImg} alt="menu 이미지" />
            ) : (
              <img className="cancel-img" src={cancelImg} alt="cancle 이미지" />
            )}
          </div>
        </div>
      </header>
      {/*<BreadcrumbItems/>*/}
    </>
  );
};
