import { fetchWrapper } from "../../component/login/utils/fetchWrapper";

export const userSkillFetch = async () => {
  try {
    return await fetchWrapper.get(
      `http://${window.location.hostname}:8080/api/user/my-skill`,
    );
  } catch {
    return {
      message: "사용자 기술 정보를 불러오지 못했습니다.",
    };
  }
};

export const userSkillUpdateFetch = async (skillListDTO) => {
  try {
    return await fetchWrapper.post(
      `http://${window.location.hostname}:8080/api/user/my-skill/update`,
      skillListDTO,
    );
  } catch {
    return {
      message: "사용자 기술 정보를 수정하지 못했습니다.",
    };
  }
};

export const userSkillDeleteFetch = async (skillId) => {
  try {
    return await fetchWrapper.delete(
      `http://${window.location.hostname}:8080/api/user/my-skill/delete/${skillId}`,
    );
  } catch {
    return {
      message: "사용자 기술 정보를 삭제하지 못했습니다.",
    };
  }
};
