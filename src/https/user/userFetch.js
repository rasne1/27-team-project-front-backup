export const userRegistFetch = async (
  usrId,
  usrEmail,
  usrName,
  usrPassword,
  usrCompanyName,
  fileList,
  envRoleId,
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
    formData.append("envRoleId", envRoleId);

    const fetchResult = await fetch("http://localhost:8080/api/user/regist", {
      method: "POST",
      body: formData,
    });
    const result = await fetchResult.json();
    console.log(result);
    return result;
  } catch (error) {
    return {
      error,
    };
  }
};

export const userFetch = async (searchKeyword) => {
  try {
    const queryString = new URLSearchParams(searchKeyword).toString();
    const fetchResult = await fetch(
      `http://localhost:8080/api/user/list?${queryString}`,
    );
    // const fetchResult = await fetch("http://20.41.124.28/api/user/list");
    const userList = await fetchResult.json();

    return { body: userList };
  } catch (e) {
    return {
      errors: "사용자 목록을 불러오지 못했습니다.",
      body: {
        users: [],
        pagination: { currentPage: 1, pageSize: 10, startRow: 0 },
      },
    };
  }
};

export const userFetchInfo = async (usrPkId) => {
  try {
    const fetchResult = await fetch(
      `http://localhost:8080/api/user/${usrPkId}`,
    );
    // const fetchResult = await fetch("http://20.41.124.28/api/user/list");
    const user = await fetchResult.json();

    return { body: user };
  } catch (e) {
    return {
      errors: "사용자 목록을 불러오지 못했습니다.",
      body: [],
    };
  }
};

export const userFetchDelete = async (usrPkId, usrDelReason) => {
  try {
    const fetchResult = await fetch(
      `http://localhost:8080/api/user/${usrPkId}/delete`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usrDelReason }),
      },
    );

    const result = await fetchResult.json();

    return result;
  } catch (e) {
    return {
      result: false,
      error: "사용자 삭제에 실패했습니다.",
    };
  }
};
