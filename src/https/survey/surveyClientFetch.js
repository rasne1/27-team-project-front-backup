import { fetchWrapper } from "../../component/login/utils/fetchWrapper";

const getSurveyApiBaseUrl = () => {
  const currentIp = window.location.hostname;
  return `http://${currentIp}:8080/api/surveys`;
};

export const fetchSurveyForm = async (svId) => {
  const response = await fetchWrapper.get(
    `${getSurveyApiBaseUrl()}/${svId}/form`,
  );

  // alert(JSON.stringify(response));

  return response;
};

export const submitSurveyAnswers = async (requestBody) => {
  const response = await fetchWrapper.post(
    `${getSurveyApiBaseUrl()}/answers/submit`,
    requestBody,
  );

  return response;
};

export const fetchTargetSurveyList = async ({
  currentPage = 1,
  pageSize = 10,
  searchCondition = {},
}) => {
  const params = new URLSearchParams();

  params.append("currentPage", currentPage);
  params.append("pageSize", pageSize);

  // 응답중은 db탐색x
  if (searchCondition.trgtYn && searchCondition.trgtYn !== "I") {
    params.append("trgtYn", searchCondition.trgtYn);
  }

  if (searchCondition.startDate) {
    params.append("startDate", searchCondition.startDate);
  }

  if (searchCondition.endDate) {
    params.append("endDate", searchCondition.endDate);
  }

  if (searchCondition.keyword) {
    params.append("keyword", searchCondition.keyword);
  }

  const response = await fetchWrapper.get(
    `${getSurveyApiBaseUrl()}/target?${params.toString()}`,
  );

  // console.log("fetchTargetSurveyList response:", response);
  return response;
};

export const cancelSurveyResponse = async (svId) => {
  const response = await fetchWrapper.post(
    `${getSurveyApiBaseUrl()}/${svId}/target/cancel`,
    {},
  );

  return response;
};

// 설문 등록
export const createSurvey = async (requestBody) => {
  const response = await fetchWrapper.post(
    `${getSurveyApiBaseUrl()}/create`,
    requestBody,
  );

  return response;
};

// 설문 기본 정보 조회
export const fetchSurveyInfo = async (svId) => {
  const response = await fetchWrapper.get(`${getSurveyApiBaseUrl()}/${svId}`);

  return response;
};

// 설문 수정/복사용 상세 정보 조회
export const fetchSurveyEditDetail = async (svId) => {
  const response = await fetchWrapper.get(
    `${getSurveyApiBaseUrl()}/${svId}/edit-detail`,
  );

  return response;
};

// 설문 수정
export const updateSurvey = async (svId, requestBody) => {
  const response = await fetchWrapper.put(
    `${getSurveyApiBaseUrl()}/${svId}`,
    requestBody,
  );

  return response;
};

// 설문 조회
export const fetchSurveyResponseResult = async (svId) => {
  const response = await fetchWrapper.get(
    `${getSurveyApiBaseUrl()}/target/${svId}/result`,
  );

  return response;
};
