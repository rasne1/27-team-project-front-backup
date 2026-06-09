import { fetchWrapper } from "../../component/login/utils/fetchWrapper";
import { fetchBlob } from "../../utils/excelDownload";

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

    const queryString = params.toString();
    const surveyList = await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/surveys?${queryString}`,
    );
    const surveyResult = surveyList.result ?? {};
    return {
      body: {
        surveys: surveyResult.result ?? surveyList.result ?? [],
        pagination: surveyList.pagination ?? {
          currentPage: 1,
          pageSize: 10,
          startRow: 0,
        },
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
    `http://${window.location.hostname}:8080/api/surveys/${surveyId}`,
  );

  return response;
};

export const fetchParticipantList = async (svId) => {
  const response = await fetchWrapper.get(
    `http://${window.location.hostname}:8080/api/surveys/${svId}/participant`,
  );
  return response?.result?.result ?? [];
};

export const fetchSendSurveyEmail = async (
  svId,
  userIds,
  sendToAll = false,
) => {
  const cleanIds = Array.isArray(userIds)
    ? userIds.map((id) => (typeof id === "object" ? id.usrId : id))
    : [];
  const response = await fetchWrapper.post(
    `http://${window.location.hostname}:8080/api/surveys/${svId}/send-email?sendToAll=${sendToAll}`,
    cleanIds,
  );
  return response;
};

export const fetchSurveyQuestions = async (svId) => {
  const response = await fetchWrapper.get(
    `http://${window.location.hostname}:8080/api/surveys/${svId}/detail`,
  );
  return response ?? [];
};
export const fetchSurveyStat = async (svId) => {
  const response = await fetchWrapper.get(
    `http://${window.location.hostname}:8080/api/surveys/${svId}/stat`,
  );
  return response ?? [];
};
export const fetchSurveyTextAnswer = async (svId) => {
  const response = await fetchWrapper.get(
    `http://${window.location.hostname}:8080/api/surveys/${svId}/text-answer`,
  );
  return response ?? [];
};
export const fetchSaveSurvey = async (surveyData) => {
  const response = await fetchWrapper.post(
    `http://${window.location.hostname}:8080/api/surveys/create`,
    surveyData,
  );
  return response;
};

// Preview 통계 조회
export const fetchSurveyPreviewStat = async (svId) => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/survey-preview/${svId}/stat`,
    );
  } catch (e) {
    console.error(e);
    return { result: [], error: "Preview 통계 조회 실패" };
  }
};

// Preview 입력형 응답 조회
export const fetchSurveyPreviewTextAnswer = async (svId) => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/survey-preview/${svId}/text-answer`,
    );
  } catch (e) {
    console.error(e);
    return { result: [], error: "Preview 입력형 응답 조회 실패" };
  }
};

// Preview 참여율 조회
export const fetchSurveyPreviewParticipation = async (svId) => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/survey-preview/${svId}/participation`,
    );
  } catch (e) {
    console.error(e);
    return { result: {}, error: "Preview 참여율 조회 실패" };
  }
};

// Preview 비교 설문 척도형 통계 조회
export const fetchSurveyCompareStat = async (svId) => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/survey-preview/${svId}/compare-stat`,
    );
  } catch (e) {
    console.error(e);
    return { result: [], error: "비교 통계 조회 실패" };
  }
};

export const fetchSurveyCompareTextAnswer = async (svId) => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/survey-preview/${svId}/compare-text-answer`,
    );
  } catch (e) {
    console.error(e);
    return { result: [], error: "비교 입력형 조회 실패" };
  }
};

// status 상태 변경
export const fetchUpdateSurveyStatus = async (svId, svStatus) => {
  const response = await fetchWrapper.patch(
    `http://${window.location.hostname}:8080/api/surveys/${svId}/status`,
    { svStatus },
  );
  return response;
};

export const fetchDeleteSurvey = async (svId) => {
  const response = await fetchWrapper.delete(
    `http://${window.location.hostname}:8080/api/surveys/${svId}`,
  );
  return response;
};

export const fetchSurveyPreviewQuestions = async (svId) => {
  const response = await fetchWrapper.get(
    `http://${window.location.hostname}:8080/api/surveys/${svId}/edit-detail`,
  );

  return response ?? [];
};

export const fetchMemberSurveyList = async (searchParams) => {
  const queryString = new URLSearchParams(searchParams).toString();
  const response = await fetchWrapper.get(
    `http://${window.location.hostname}:8080/api/surveys/target?${queryString}`,
  );
  return response;
};

export const fetchCancelSurveyTarget = async (svId) => {
  const response = await fetchWrapper.post(
    `http://${window.location.hostname}:8080/api/surveys/${svId}/target/cancel`,
    {},
  );
  return response;
};

export const fetchStartTargetSurvey = async (svId, requestVO) => {
  const response = await fetchWrapper.post(
    `http://${window.location.hostname}:8080/api/surveys/${svId}/target-start`,
    requestVO,
  );
  return response;
};
export const fetchAllUsers = async (params) => {
  const queryString = params
    ? `?${new URLSearchParams(params).toString()}`
    : "";
  const response = await fetchWrapper.get(
    `http://${window.location.hostname}:8080/api/user/list${queryString}`,
  );
  return response;
};
export const createSurveyTargets = async (targetData) => {
  const response = await fetchWrapper.post(
    `http://${window.location.hostname}:8080/api/survey/targetRegist`,
    targetData,
  );
  return response;
};

/* 엑셀 다운 */
export const fetchSurveyExcel = async (searchParams) => {
  const queryString = new URLSearchParams(searchParams).toString();
  return fetchBlob(
    `http://${window.location.hostname}:8080/api/surveys/excel?${queryString}`,
  );
};
