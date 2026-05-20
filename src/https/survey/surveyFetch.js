import { fetchWrapper } from "../../component/login/utils/fetchWrapper";

export const surveyFetch = async (searchKeyword) => {
  try {
    const queryString = new URLSearchParams(searchKeyword).toString();
    const fetchResult = await fetch(
      `http://localhost:8080/api/surveys?${queryString}`,
    );
    const surveyList = await fetchResult.json();

    return {
      body: {
        surveys: surveyList.result?.result ?? [],
        pagination: surveyList.pagination ?? {},
      },
    };
  } catch (e) {
    return {
      errors: "설문조사 목록을 불러오지 못했습니다.",
      body: {
        surveys: [],
        pagination: { currentPage: 1, pageSize: 10, startRow: 0 },
      },
    };
  }
};
export const fetchSurveyDetail = async (surveyId) => {
  const response = await fetchWrapper.get(
    `http://localhost:8080/api/surveys/${surveyId}`,
  );
  // const data = await response.json();
  return response;
};
export const fetchParticipantList = async () => {
  // const response = await fetch("http://localhost:8080/api/participant");
  const response = await fetchWrapper.get(
    "http://localhost:8080/api/participant",
  );
  // const data = await response.json();
  return response.result.result;
};
export const fetchSendSurveyEmail = async (svId, sendToAll) => {
  const response = await fetch(
    `http://localhost:8080/api/surveys/${svId}/send-email?sendToAll=${sendToAll}`,
    { method: "POST" },
  );
  const data = await response.json();
  return data;
};
export const fetchSurveyQuestions = async (svId) => {
  const response = await fetchWrapper.get(
    `http://localhost:8080/api/surveys/${svId}/detail`,
  );
  return response?.result ?? [];
};
