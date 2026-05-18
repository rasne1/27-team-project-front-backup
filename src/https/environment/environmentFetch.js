// 상위 그룹 조회
export const fetchGroupList = async () => {
  try {
    const fetchResult = await fetch(
      "http://localhost:8080/api/environment/group",
      {
        method: "GET",
      },
    );

    if (!fetchResult.ok) {
      throw new Error("상위 그룹 조회 실패");
    }

    return await fetchResult.json();
  } catch (e) {
    return {
      result: false,
      error: "서비스가 잠시 중단되었습니다.",
    };
  }
};

// 하위 그룹 조회
export const fetchChildList = async (groupId) => {
  try {
    const fetchResult = await fetch(
      `http://localhost:8080/api/environment/list/${groupId}`,
      {
        method: "GET",
      },
    );

    if (!fetchResult.ok) {
      throw new Error("하위 그룹 조회 실패");
    }

    return await fetchResult.json();
  } catch (e) {
    return {
      result: false,
      error: "서비스가 잠시 중단되었습니다.",
    };
  }
};
