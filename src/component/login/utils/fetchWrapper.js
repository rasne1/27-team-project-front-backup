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

  if (responseDTO && responseDTO.status && responseDTO.status !== 200) {
    if (responseDTO.status === 401) {
      sessionStorage.removeItem("accessToken");
    }
    const error = new Error();
    error.response = responseDTO.result;

    throw error;
  }

  return responseDTO.result || {};
}
