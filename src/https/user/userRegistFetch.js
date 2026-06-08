import { fetchWrapper } from "../../component/login/utils/fetchWrapper";

export const userRegistFetch = async (
  usrId,
  usrEmail,
  usrName,
  usrPassword,
  usrCompanyName,
  fileList,
  role,
) => {
  try {
    const formData = new FormData();
    formData.append("usrId", usrId);
    formData.append("usrEmail", usrEmail);
    formData.append("usrName", usrName);
    formData.append("usrPassword", usrPassword);
    formData.append("usrCompanyName", usrCompanyName);
    for (const file of fileList) {
      formData.append("fileList", file);
    }
    formData.append("role", role);

    const fetchResult = await fetch(
      `http://${window.location.hostname}:8080/api/user/regist`,
      {
        method: "POST",
        body: formData,
      },
    );
    return await fetchResult.json();
  } catch {
    return {
      error: true,
      content: "서버가 원활하지 않습니다. 잠시 후 다시 시도해주세요.",
    };
  }
};

export const idDuplicateFetch = async (id) => {
  try {
    const fetchResult = await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/user/id/${id}`,
    );
    return await fetchResult.json();
  } catch {
    return {
      error: true,
      content: "서버가 원활하지 않습니다. 잠시 후 다시 시도해주세요.",
    };
  }
};

export const emailDuplicateFetch = async (email) => {
  try {
    const fetchResult = await fetch(
      `http://${window.location.hostname}:8080/api/user/email/${email}`,
    );
    return await fetchResult.json();
  } catch {
    return {
      error: true,
      content: "서버가 원활하지 않습니다. 잠시 후 다시 시도해주세요.",
    };
  }
};

export const emailAuthCodeSendFetch = async (email) => {
  try {
    const fetchResult = await fetch(
      `http://${window.location.hostname}:8080/api/email/auth/${email}`,
      {
        method: "POST",
      },
    );
    return await fetchResult.json();
  } catch {
    return {
      error: true,
      content: "서버가 원활하지 않습니다. 잠시 후 다시 시도해주세요.",
    };
  }
};

export const emailAuthCodeCheckFetch = async (email, authCode) => {
  try {
    const fetchResult = await fetch(
      `http://${window.location.hostname}:8080/api/email/auth/check`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, authCode }),
      },
    );
    return await fetchResult.json();
  } catch {
    return {
      error: true,
      content: "서버가 원활하지 않습니다. 잠시 후 다시 시도해주세요.",
    };
  }
};
