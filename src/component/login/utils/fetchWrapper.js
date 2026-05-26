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
    if (response.status === 401) {
      alert("아이디 비빌번호가 틀리거나 30분 뒤에 다시 로그인해주세요.");
      sessionStorage.removeItem("accessToken");
      // 여기서 로그인 모달을 띄우거나 페이지 이동 로직 추가
    } else if (response.status === 403) {
      alert("접근 권한이 없습니다. (관리자 전용)");
    } else if (response.status === 400) {
      alert("올바른 값을 입력해주세요");
    } else if (response.status === 423) {
      alert("비밀번호를 5번 이상 틀려 메일을 보냈습니다.");
    }
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const contentType = response.headers.get("content-type");
  if (contentType && contentType.includes("application/json")) {
    return await response.json();
  } else {
    return await response.text(); // ResponseEntity<String> 대응
  }
}
