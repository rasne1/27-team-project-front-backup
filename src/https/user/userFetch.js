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
