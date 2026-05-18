export const fetchParticipantList = async () => {
  try {
    const fetchResult = await fetch("http://localhost:8080/api/participant");
    const data = await fetchResult.json();

    return { body: data?.result?.result || [] };
  } catch (e) {
    return {
      errors: "참여자 목록을 불러오지 못했습니다.",
      body: [],
    };
  }
};
export const fetchSurveyDetail = async (surveyId) => {
  const response = await fetch(`http://localhost:8080/api/surveys/${surveyId}`);
  const data = await response.json();
  return data;
};
