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
import { generatePath, Link, useNavigate, useLocation } from "react-router-dom";
import { loginPageActions } from "../../toolkit/slices/loginPageSlice.js";
import { useEffect, useState } from "react";
import { loginInfoActions } from "../../toolkit/slices/loginInfoSlice.js";
import { jwtDecode } from "jwt-decode";
import { fetchWrapper } from "../login/utils/fetchWrapper.js";
import { menuEnvironmentFetch } from "../../https/environment/environmentFetch.js";
import { BreadcrumbItems } from "./Breadcrumb.jsx";
import PasswordCheck from "../user-page/components/user/component/PasswordCheck.jsx";

export const Header = () => {
  const location = useLocation();
  const token = useSelector((state) => state.loginInfo.token);
  const tokenPayload = token ? jwtDecode(token) : null;
  const isUser = tokenPayload?.userType === "USER";
  const user = useSelector((state) => state.loginInfo.user);
  const asideToggle = useSelector((state) => state.ui.asideToggle);
  const menuList = useSelector((state) => state.ui.menu);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isPasswordCheckModalOpen, setIsPasswordCheckModalOpen] = useState();
  useEffect(() => {
    const menuEnvironment = async () => {
      const fetchResult = await menuEnvironmentFetch("010000");
      dispatch(uiActions.setMenu(fetchResult.result));
    };
    menuEnvironment();
  }, []);

  useEffect(() => {
    const savedToken = sessionStorage.getItem("accessToken");
    if (savedToken && !token) {
      dispatch(loginInfoActions.setToken(savedToken));
    }

    if (token && !user) {
      const fetchCurrentUserInfo = async () => {
        try {
          const userType = jwtDecode(token).userType.toLowerCase();
          const currentIp = window.location.hostname;
          const response = await fetchWrapper.get(
            `http://${currentIp}:8080/api/${userType}/loginInfo`,
          );
          dispatch(loginInfoActions.setUserInfo(response));
        } catch {
          alert("회원 정보를 가져올 수 없습니다.");
        }
      };
      fetchCurrentUserInfo();
    }
  }, [token, user, dispatch]);

  useEffect(() => {
    if (!token) {
      return;
    }

    const tokenPayload = jwtDecode(token);
    const shouldForcePasswordChange =
      tokenPayload.userType === "USER" && tokenPayload.isPasswordReset === "Y";

    if (
      shouldForcePasswordChange &&
      (location.pathname !== "/my-page" ||
        location.search !== "?forcePassword=Y")
    ) {
      navigate("/my-page?forcePassword=Y", { replace: true });
    }
  }, [token, location.pathname, location.search, navigate]);

  const onClickMenuHandler = () => {
    dispatch(uiActions.changeAsideToggle());
  };

  const onClickAdminLoginHandler = async () => {
    try {
      const currentIp = window.location.hostname;
      const response = await fetch(
        `http://${currentIp}:8080/api/admin/checkIp`,
      );
      const data = await response.json();

      if (data.result.isAllowed) {
        dispatch(loginPageActions.openModal("ADMIN"));
      } else {
        dispatch(loginPageActions.openModal("ADMIN_IP_ACCESS_FAIL"));
      }
    } catch (error) {
      alert("IP 검증을 할 수 없습니다.", error.response.message);
      dispatch(loginPageActions.closeModal());
    }
  };

  const onClickUserLoginHandler = (e) => {
    e.preventDefault();
    dispatch(loginPageActions.openModal("LOGIN"));
  };

  const onClickUserLogoutHandler = () => {
    setIsPasswordCheckModalOpen(false);
    sessionStorage.removeItem("accessToken");
    dispatch(loginInfoActions.clearLoginInfo());
    navigate("/");
  };

  const onClickMyPageHandler = (event) => {
    event.preventDefault();
    setIsPasswordCheckModalOpen(true);
  };

  const onClickClosePasswordCheckModalHandler = () => {
    setIsPasswordCheckModalOpen(false);
  };

  const rootItem = menuList.find(
    (item) => item.envParentId === null || item.envParentId === "",
  );
  let topMenu = rootItem
    ? menuList.filter((item) => item.envParentId === rootItem.envId)
    : [];

  if (isUser) {
    topMenu = topMenu.filter((menu) =>
      ["010100", "010200", "010500"].includes(menu.envId),
    );
  }

  // TODO 환경변수로 관리하도록 리펙토링
  return (
    <>
      <header>
        <div className="main-nav">
          <Link to="/">
            <img className="logo-img" src={logoImg} alt="logo 이미지" />
          </Link>
          {topMenu.map((menu) => (
            <Link key={menu.envId} to={`/${generatePath(menu.envLogicName)}`}>
              <div>{menu.envName}</div>
            </Link>
          ))}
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
              {/* TODO: 관리자 계정일 때 프로필 사진 누를 때 마이페이지 링크 막기 */}
              <Link to="/my-page" onClick={onClickMyPageHandler}>
                <img
                  className="user-img"
                  src={
                    user && user.filePath
                      ? `http://${window.location.hostname}:8080/api/file/display?filePath=${encodeURIComponent(user.filePath)}&fileExt=${user.fileExtension}`
                      : userImg
                  }
                  alt="user 이미지"
                />
              </Link>
              <div>
                <div>{user?.name ? `${user.name}` : "로딩 중..."} 님</div>
                <div>{user?.companyName || ""}</div>
              </div>
              <a href="">
                <img
                  className="logout-img"
                  onClick={onClickUserLogoutHandler}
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
      <BreadcrumbItems />
      {isPasswordCheckModalOpen && (
        <PasswordCheck
          onClose={onClickClosePasswordCheckModalHandler}
          onSuccess={() => {
            setIsPasswordCheckModalOpen(false);
            navigate("/my-page");
          }}
          onRestricted={onClickUserLogoutHandler}
        />
      )}
    </>
  );
};
