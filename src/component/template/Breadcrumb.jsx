import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

export const BreadcrumbItems = () => {
  const location = useLocation();

  const menuList = useSelector((state) => state.ui.menu ?? []);

  const pathname = location.pathname;

  let menuLogicName = pathname.replace(/^\/+/, "");
  let title = "";

  if (pathname.startsWith("/user/")) {
    menuLogicName = "user-list";
    title = "사용자 상세";
  }

  if (pathname.startsWith("/admin/")) {
    menuLogicName = "admin-list";
    title = "관리자 상세";
  }

  if (pathname.startsWith("/survey-preview/")) {
    menuLogicName = "survey-list/demand";
    title = "결과 미리보기";
  }

  if (pathname.startsWith("/surveyResult/")) {
    menuLogicName = "survey-list/demand";
    title = "설문 답변 보기";
  }

  if (pathname.startsWith("/participant/")) {
    menuLogicName = "survey-list/demand";
    title = "설문 참여 회원 목록";
  }

  if (pathname.startsWith("/surveyPage/")) {
    menuLogicName = "survey-list/demand";
    title = "설문 문항 목록";
  }

  if (
    pathname.startsWith("/survey-list/") &&
    pathname.includes("/surveyCreate")
  ) {
    menuLogicName = "survey-list/demand";
    title = "설문 등록";
  }

  if (pathname.startsWith("/surveys/")) {
    menuLogicName = "surveyList";
    title = "설문 응답";
  }

  if (pathname === "/surveyCancel") {
    menuLogicName = "surveyList";
    title = "설문 취소";
  }

  if (pathname === "/admin-regist") {
    menuLogicName = "admin-list";
    title = "관리자 회원가입";
  }

  if (pathname === "/questions") {
    menuLogicName = "inq";
    title = "1:1 문의 등록";
  }

  if (pathname.startsWith("/answer/api/question/")) {
    menuLogicName = "inq";
    title = "답변";
  }

  if (pathname === "/sign-up") {
    title = "회원가입";
  }

  const currentMenu = menuList.find(
    (menu) => menu.envLogicName === menuLogicName,
  );

  const breadcrumbItems = [];

  let current = currentMenu;

  while (current) {
    if (current.envId !== "010000") {
      breadcrumbItems.unshift(current);
    }

    current = menuList.find((menu) => menu.envId === current.envParentId);
  }

  if (title) {
    breadcrumbItems.push({
      envId: "extra",
      envName: title,
      isExtra: true,
    });
  }

  const linkMap = {
    surveyList: "/surveyList",

    "survey-list/demand": "/survey-list/demand",
    "survey-list/prepost": "/survey-list/prepost",
    "survey-list/satisfaction": "/survey-list/satisfaction",

    faqadmin: "/faqadmin",
    faquser: "/faquser",
    inq: "/inq",
    environment: "/envrionement",

    "my-page": "/my-page",
    "user-list": "/user-list",
    "admin-list": "/admin-list",
  };

  if (breadcrumbItems.length === 0) {
    return null;
  }

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
        padding: "1rem 1.5rem",
      }}
    >
      <Link
        to="/"
        style={{
          display: "flex",
          alignItems: "center",
          color: "#6b7280",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          height="1.25rem"
          viewBox="0 -960 960 960"
          width="1.25rem"
          fill="currentColor"
        >
          <path d="M240-200h120v-240h240v240h120v-360L480-740 240-560v360Zm-80 80v-480l320-240 320 240v480H520v-240h-80v240H160Zm320-350Z" />
        </svg>
      </Link>

      {breadcrumbItems.map((menu, index) => {
        const isLast = index === breadcrumbItems.length - 1;

        const path =
          linkMap[menu.envLogicName] ??
          (menu.envLogicName ? `/${menu.envLogicName}` : null);

        return (
          <div
            key={menu.envId}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="1rem"
              viewBox="0 -960 960 960"
              width="1rem"
              fill="#9ca3af"
            >
              <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z" />
            </svg>

            {isLast || menu.isExtra || !path ? (
              <span>{menu.envName}</span>
            ) : (
              <Link to={path}>{menu.envName}</Link>
            )}
          </div>
        );
      })}
    </nav>
  );
};
