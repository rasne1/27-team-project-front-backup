export const fetchWrapper = {
  get: (url) => request("GET", url),
  post: (url, body) => request("POST", url, body),
  put: (url, body) => request("PUT", url, body),
  patch: (url, body) => request("PATCH", url, body),
  delete: (url) => request("DELETE", url),
};

async function request(method, url, body) {
  const token = sessionStorage.getItem("accessToken");

  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `${token}`;
  }

  const options = {
    method,
    headers,
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error("서버 통신 장애가 발생했습니다.");
  }

  const responseDTO = await response.json();
  const result = responseDTO.result;

  if (result && result.status && result.status !== 200) {
    const errorMessage = result.message || "요청 처리 중 오류가 발생했습니다.";

    if (result.status === 401) {
      sessionStorage.removeItem("accessToken");
    }
    throw new Error(errorMessage);
  }

  return result || {};
}
