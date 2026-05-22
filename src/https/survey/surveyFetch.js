import { fetchWrapper } from "../../component/login/utils/fetchWrapper";

export const surveyFetch = async (searchKeyword) => {
  try {
    const params = new URLSearchParams();

    Object.entries(searchKeyword).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((item) => params.append(key, item));
      } else {
        params.append(key, value);
      }
    });

    const queryString = new URLSearchParams(searchKeyword).toString();
    const surveyList = await fetchWrapper.get(
      `http://localhost:8080/api/surveys?${queryString}`,
    );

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

  return response;
};

export const fetchParticipantList = async () => {
  const response = await fetchWrapper.get(
    "http://localhost:8080/api/participant",
  );

  return response?.result?.result ?? [];
};

export const fetchSendSurveyEmail = async (svId, sendToAll) => {
  const response = await fetchWrapper.post(
    `http://localhost:8080/api/surveys/${svId}/send-email?sendToAll=${sendToAll}`,
  );

  return response;
};

export const fetchSurveyQuestions = async (svId) => {
  const response = await fetchWrapper.get(
    `http://localhost:8080/api/surveys/${svId}/detail`,
  );
  return response?.result ?? [];
};
export const fetchSurveyStat = async (svId) => {
  const response = await fetchWrapper.get(
    `http://localhost:8080/api/surveys/${svId}/stat`,
  );
  return response?.result ?? [];
};
export const fetchSurveyTextAnswer = async (svId) => {
  const response = await fetchWrapper.get(
    `http://localhost:8080/api/surveys/${svId}/text-answer`,
  );
  return response?.result ?? [];
};
