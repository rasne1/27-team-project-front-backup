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
    headers["Authorization"] = `Bearer ${token}`;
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
    const errorBody = await response.json();
    const errorMessage = errorBody.message || errorMessage;
    if (response.status === 401) {
      alert("아이디 비밀번호가 틀리거나 30분 뒤에 다시 로그인해주세요.");
      sessionStorage.removeItem("accessToken");
    } else if (response.status === 403) {
      alert(errorMessage || "접근 권한이 없습니다. (관리자 전용)");
    } else if (response.status === 400) {
      alert(errorMessage || "올바른 값을 입력해주세요");
    } else if (response.status === 423) {
      alert(errorMessage || "비밀번호를 5번 이상 틀려 메일을 보냈습니다.");
    }
    throw new Error(errorMessage);
  }

  const contentType = response.headers.get("content-type");
  if (contentType && contentType.includes("application/json")) {
    return await response.json();
  } else {
    return await response.text(); // ResponseEntity<String> 대응
  }
}
