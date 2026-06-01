export const adminSearchFetch = async (searchRequestBody) => {
  try {
    const fetchResult = await fetch(
      "http://${window.location.hostname}:8080/api/admin/view",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `${sessionStorage.getItem("accessToken")}`,
        },
        body: JSON.stringify(searchRequestBody),
      },
    );
    return await fetchResult.json();
  } catch {
    return {
      message: "관리자 목록을 불러오지 못했습니다.",
    };
  }
};
