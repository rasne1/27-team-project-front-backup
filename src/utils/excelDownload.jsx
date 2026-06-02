export const fetchBlob = async (url) => {
  const token = sessionStorage.getItem("accessToken");

  const headers = {};

  if (token) {
    headers["Authorization"] = token;
  }

  const response = await fetch(url, {
    method: "GET",
    headers,
  });

  if (!response.ok) {
    throw new Error("다운로드 실패");
  }

  return response.blob();
};
