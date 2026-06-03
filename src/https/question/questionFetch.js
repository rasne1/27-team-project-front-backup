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
  try {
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

    return fetchResult;
  } catch (e) {
    console.error("🚨 fetchAddQuestion 내부 에러 발생 원인:", e);

    return {
      result: false,
      error: "서비스 잠시 중단 되었습니다. 잠시 후 다시 시도해주세요",
    };
  }
};

// 1대1 문의 등록 전 유저 정보 조회
export const fetchUserInfo = async () => {
  try {
    const fetchResult = await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/user/userInfo`,
    );

    return fetchResult;
  } catch (e) {
    return {
      result: false,
      error: "서비스 잠시 중단 되었습니다. 잠시 후 다시 시도해주세요",
    };
  }
};

export const fetchEnvList = async () => {
  try {
    const fetchResult = await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/environment/envList`,
    );

    return fetchResult;
  } catch (e) {
    return {
      result: false,
      error: "서비스 잠시 중단 되었습니다. 잠시 후 다시 시도해주세요",
    };
  }
};

// 1대1 문의 상세 조회
export const fetchOneQuestion = async (qnaId) => {
  try {
    const fetchResult = await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/question/questionDetail?qnaId=${qnaId}`,
    );

    return fetchResult;
  } catch (e) {
    return {
      result: false,
      error: "서비스 잠시 중단 되었습니다. 잠시 후 다시 시도해주세요",
    };
  }
};

export const fetchUserQuestionList = async () => {
  try {
    const fetchResult = await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/question/inq`,
    );
    return fetchResult;
  } catch (e) {
    return {
      result: false,
      error: "서비스 잠시 중단 되었습니다. 잠시 후 다시 시도해주세요",
    };
  }
};
