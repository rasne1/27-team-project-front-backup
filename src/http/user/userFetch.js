export const userFetch = async (searchKeyword) => {
  try {
    const queryString = new URLSearchParams(searchKeyword).toString();
    const fetchResult = await fetch(
      `http://localhost:8080/api/user/list?${queryString}`,
    );
    // const fetchResult = await fetch("http://20.41.124.28/api/user/list");
    const userList = await fetchResult.json();

    return { body: userList };
  } catch (e) {
    return {
      errors: "사용자 목록을 불러오지 못했습니다.",
      body: [],
    };
  }
};

export const userFetchInfo = async (usrId) => {
  try {
    const fetchResult = await fetch(`http://localhost:8080/api/user/${usrId}`);
    // const fetchResult = await fetch("http://20.41.124.28/api/user/list");
    const user = await fetchResult.json();

    return { body: user };
  } catch (e) {
    return {
      errors: "사용자 목록을 불러오지 못했습니다.",
      body: [],
    };
  }
};
