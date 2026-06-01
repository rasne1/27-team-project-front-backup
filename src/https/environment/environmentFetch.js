import { fetchWrapper } from "../../component/login/utils/fetchWrapper";

// 상위 그룹 조회
export const fetchParentList = async () => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/environment/parent`,
    );
  } catch (e) {
    console.error(e);
    return { result: false, error: "상위 그룹 조회 실패" };
  }
};

//하위 그룹 조회
export const fetchChildList = async (envParentId) => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/environment/list/${envParentId}`,
    );
  } catch (e) {
    console.error(e);
    return { result: false, error: "하위 그룹 조회 실패" };
  }
};

// 환경 변수 등록
export const createEnvironment = async (environmentData) => {
  try {
    return await fetchWrapper.post(
      `http://${window.location.hostname}:8080/api/environment`,
      environmentData,
    );
  } catch (e) {
    console.error(e);
    return { result: false, error: "환경 변수 등록 실패" };
  }
};

// 환경 변수 수정
export const updateEnvironment = async (envId, environmentData) => {
  try {
    return await fetchWrapper.patch(
      `http://${window.location.hostname}:8080/api/environment/${envId}`,
      environmentData,
    );
  } catch (e) {
    console.error(e);
    return { result: false, error: "환경 변수 수정 실패" };
  }
};

// 재현
export const menuEnvironmentFetch = async (rootEnvId) => {
  try {
    const fetchResult = await fetch(
      `http://${window.location.hostname}:8080/api/environment/tree/${rootEnvId}`,
    );
    return await fetchResult.json();
  } catch {
    return {
      message: "환경 변수 목록을 불러오지 못했습니다.",
    };
  }
};
