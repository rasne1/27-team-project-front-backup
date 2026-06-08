import "./css/aside.css";
import { useDispatch, useSelector } from "react-redux";
import { uiActions } from "../../toolkit/slices/uiSlice.js";
import { useState } from "react";
import { generatePath } from "../../utils/routerUtils.jsx";
import { Link } from "react-router-dom";
import underarrowImg from "./image/underarrow.png";
import rightarrowImg from "./image/rightarrow.png";
import { loginPageActions } from "../../toolkit/slices/loginPageSlice.js";

export const Aside = () => {
  const asideToggle = useSelector((state) => state.ui.asideToggle);
  const menuEnv = useSelector((state) => state.ui.menu);
  const token = useSelector((state) => state.loginInfo.token);
  const dispatch = useDispatch();

  const [openMenus, setOpenMenus] = useState({});

  const onCloseHandler = () => {
    dispatch(uiActions.changeAsideToggle());
  };

  const toggleSubMenu = (e, id) => {
    e.preventDefault();
    setOpenMenus((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const onClickAdminLoginHandler = async () => {
    dispatch(uiActions.changeAsideToggle());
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

  const asideMenuAdder = () => {
    const rootEnvId = menuEnv.find(
      (item) => item.envParentId === "" || item.envParentId === null,
    );
    if (!rootEnvId) {
      return null;
    }

    const mainMenus = menuEnv.filter(
      (item) => item.envParentId === rootEnvId.envId,
    );

    return mainMenus.map((main) => {
      const subMenus = menuEnv.filter((sub) => sub.envParentId === main.envId);
      const hasSub = subMenus.length > 0;
      const isOpen = openMenus[main.envId];

      return (
        <div key={main.envId} className="menu-group">
          <Link
            to={hasSub ? "#" : `/${main.envLogicName}`}
            onClick={(e) =>
              hasSub ? toggleSubMenu(e, main.envId) : onCloseHandler()
            }
            className={hasSub ? "has-sub" : "no-sub"}
          >
            {hasSub ? (
              isOpen ? (
                <img className="arrow-img" src={underarrowImg} alt="v" />
              ) : (
                <img className="arrow-img" src={rightarrowImg} alt=">" />
              )
            ) : (
              <div className="arrow-spacer" />
            )}{" "}
            <span>{main.envName}</span>
          </Link>

          {hasSub && isOpen && (
            <div className="sub-menu-list">
              {subMenus.map((sub) => (
                <Link
                  key={sub.envId}
                  to={`/${generatePath(sub.envLogicName)}`}
                  className="sub-item"
                  onClick={onCloseHandler}
                >
                  {sub.envName}
                </Link>
              ))}
            </div>
          )}
        </div>
      );
    });
  };

  return (
    <>
      <div
        className={asideToggle ? "aside-active" : "aside-disable"}
        onClick={onCloseHandler}
      />
      <aside className={asideToggle ? "open" : ""}>
        <div className="aside-content">{asideMenuAdder()}</div>
        {!token && (
          <div className="admin-area">
            <div className="admin-login" onClick={onClickAdminLoginHandler}>
              관리자 로그인
            </div>
            <Link to="/admin-regist">
              <div className="admin-login">관리자 가입</div>
            </Link>
          </div>
        )}
      </aside>
    </>
  );
};
