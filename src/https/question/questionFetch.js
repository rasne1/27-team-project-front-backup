import { fetchWrapper } from "../../component/login/utils/fetchWrapper";

// 1대1 문의 등록
export const fetchAddQuestion = async (
  title,
  content,
  envId,
  qnaName,
  qnaCompanyName,
  usrPkId,
  files,
) => {
  const formData = new FormData();
  formData.append("qnaTitle", title); // 문의 제목
  formData.append("qnaContent", content); //문의 내용
  formData.append("envId", envId); //문의 질문 분야
  formData.append("qnaName", qnaName); //문의자 이름
  formData.append("qnaCompany", qnaCompanyName); //문의자 회사명
  formData.append("usrPkId", usrPkId); //문의자 PK ID

  for (const file of files) {
    formData.append("qnaFiles", file); //파일
  }

  const fetchResult = await fetch(
    `http://${window.location.hostname}:8080/api/question/write`,
    {
      method: "POST",
      headers: {
        Authorization: sessionStorage.getItem("accessToken"),
      },
      body: formData,
    },
  );
  if (!fetchResult.ok) {
    throw new Error("서버 통신 장애가 발생했습니다.");
  }
  const responseDTO = await fetchResult.json();
  if (responseDTO && responseDTO.status && responseDTO.status !== 200) {
    const error = new Error();
    error.response = responseDTO.result;
    throw error;
  }
  return responseDTO.result || {};
};

// 1대1 문의 등록 전 유저 정보 조회
export const fetchUserInfo = async () => {
  return await fetchWrapper.get(
    `http://${window.location.hostname}:8080/api/user/userInfo`,
  );
};

export const fetchEnvList = async () => {
  return await fetchWrapper.get(
    `http://${window.location.hostname}:8080/api/environment/envList`,
  );
};

// 1대1 문의 상세 조회
export const fetchOneQuestion = async (qnaId) => {
  return await fetchWrapper.get(
    `http://${window.location.hostname}:8080/api/question/questionDetail?qnaId=${qnaId}`,
  );
};

export const fetchUserQuestionList = async () => {
  return await fetchWrapper.get(
    `http://${window.location.hostname}:8080/api/question/inq`,
  );
};
