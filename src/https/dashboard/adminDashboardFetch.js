import { fetchWrapper } from "../../component/login/utils/fetchWrapper";

export const adminAiReportFetch = async () => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/admin/dashboard/ai-report`,
    );
  } catch {
    return {
      message: "AI 리포트를 불러오지 못했습니다.",
    };
  }
};

export const adminAiReportRefresh = async () => {
  try {
    return await fetchWrapper.post(
      `http://${window.location.hostname}:8080/api/admin/dashboard/refresh`,
    );
  } catch {
    return {
      message: "AI 분석 실행에 실패했습니다.",
    };
  }
};

export const adminSkillTrendFetch = async () => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/admin/dashboard/skill-trend`,
    );
  } catch {
    return {
      message: "기술 트렌드를 불러오지 못했습니다.",
    };
  }
};
