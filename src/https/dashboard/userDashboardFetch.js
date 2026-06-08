import { fetchWrapper } from "../../component/login/utils/fetchWrapper";

export const userAiReportFetch = async () => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/user/dashboard/ai-report`,
    );
  } catch (error) {
    console.error("Failed to fetch AI report:", error);
    throw error;
  }
};

export const userAiReportRefresh = async () => {
  try {
    const response = await fetchWrapper.post(
      `http://${window.location.hostname}:8080/api/user/dashboard/refresh`,
    );
    return response.json();
  } catch (error) {
    console.error("Failed to refresh AI report:", error);
    throw error;
  }
};

export const userTargetSurveyFetch = async () => {
  try {
    const response = await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/surveys/target`,
    );

    return response;
  } catch (error) {
    console.error("Failed to fetch target surveys:", error);
    throw error;
  }
};
