import { fetchWrapper } from "../../component/login/utils/fetchWrapper";
import { fetchBlob } from "../../utils/excelDownload";

export const userFetch = async (searchKeyword) => {
  try {
    const queryString = new URLSearchParams(searchKeyword).toString();
    const userList = await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/user/list?${queryString}`,
    );

    return { body: userList };
  } catch {
    return {
      message: "사용자 목록을 불러오지 못했습니다.",
    };
  }
};

export const userFetchInfo = async (usrPkId, accountType = "USER") => {
  try {
    const url =
      accountType === "ADMIN"
        ? `http://${window.location.hostname}:8080/api/admin/${usrPkId}`
        : `http://${window.location.hostname}:8080/api/user/${usrPkId}`;

    const userList = await fetchWrapper.get(url);

    return { body: userList };
  } catch {
    return {
      message: "사용자 목록을 불러오지 못했습니다.",
    };
  }
};

export const userFetchCheckMyPagePassword = async (usrPassword) => {
  try {
    return await fetchWrapper.post(
      `http://${window.location.hostname}:8080/api/user/my-page/password/check`,
      { usrPassword },
    );
  } catch {
    return { message: "비밀번호를 확인하지 못했습니다." };
  }
};

export const userFetchMyInfo = async () => {
  try {
    const userInfo = await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/user/my-page`,
    );

    return { body: userInfo };
  } catch {
    return {
      message: "내 정보를 불러오지 못했습니다.",
    };
  }
};

export const userFetchUpdateMyInfo = async (myInfo) => {
  try {
    const userInfo = await fetchWrapper.patch(
      `http://${window.location.hostname}:8080/api/user/my-page`,
      myInfo,
    );

    return { body: userInfo };
  } catch {
    return { message: "회원 정보를 수정하지 못했습니다." };
  }
};

export const userFetchWithdrawMyInfo = async (usrDelReason) => {
  try {
    const result = await fetchWrapper.patch(
      `http://${window.location.hostname}:8080/api/user/my-page/delete`,
      { usrDelReason },
    );

    return { body: result };
  } catch {
    return {
      message: "회원 탈퇴에 실패했습니다.",
    };
  }
};

export const userFetchUpdateMyEmail = async (emailInfo) => {
  try {
    const result = await fetchWrapper.patch(
      "http://${window.location.hostname}:8080/api/user/my-page/email",
      emailInfo,
    );

    return { body: result };
  } catch {
    return {
      message: "이메일을 변경하지 못했습니다.",
    };
  }
};

export const userFetchUpdateMyPassword = async (passwordInfo) => {
  try {
    const result = await fetchWrapper.patch(
      `http://${window.location.hostname}:8080/api/user/my-page/password`,
      passwordInfo,
    );

    return { body: result };
  } catch {
    return {
      message: "비밀번호를 변경하지 못했습니다.",
    };
  }
};

export const userFetchDelete = async (
  usrPkId,
  usrDelReason,
  accountType = "USER",
) => {
  try {
    const result =
      accountType === "ADMIN"
        ? await fetchWrapper.delete(
            `http://${window.location.hostname}:8080/api/admin/${usrPkId}`,
          )
        : await fetchWrapper.patch(
            `http://${window.location.hostname}:8080/api/user/${usrPkId}/delete`,
            { usrDelReason },
          );

    return result;
  } catch {
    return {
      message: "사용자 삭제에 실패했습니다.",
    };
  }
};

export const userFetchChangePassword = async (
  usrPkId,
  pchReason,
  accountType = "USER",
) => {
  try {
    const result =
      accountType === "ADMIN"
        ? await fetchWrapper.patch(
            `http://${window.location.hostname}:8080/api/admin/${usrPkId}/password`,
          )
        : await fetchWrapper.patch(
            `http://${window.location.hostname}:8080/api/user/${usrPkId}/password`,
            { pchReason },
          );

    return result;
  } catch {
    return {
      message: "비밀번호 변경에 실패했습니다.",
    };
  }
};

export const userFetchExcelDownload = async (searchKeyword, reason) => {
  const queryString = new URLSearchParams({
    ...searchKeyword,
    reason,
  }).toString();

  const blob = await fetchBlob(
    `http://${window.location.hostname}:8080/api/user/excel/download?${queryString}`,
  );

  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");

  a.href = url;
  a.download = "사원정보.xlsx";

  document.body.appendChild(a);

  a.click();

  a.remove();

  URL.revokeObjectURL(url);
};
