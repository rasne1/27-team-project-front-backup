export const getTokenPayload = () => {
  const token = sessionStorage.getItem("accessToken");
  if (!token) {
    return null;
  }

  const payload = token.split(".")[1];

  if (!payload) {
    return null;
  }

  try {
    const base64 = payload.replace(/-/g, "+").replaceAll(/_/g, "/");
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, (char) => {
      char.charCodeAt(0);

      return JSON.parse(new TextDecoder().decode(bytes));
    });
  } catch {
    return null;
  }
};

export const getLoginUserName = () => {
  const payload = getTokenPayload();

  return payload?.usrName || "";
};
