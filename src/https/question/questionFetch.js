// 1대1 문의 등록
export const fetchAddQuestion = async (title, content, files, envName) => {
  try {
    const formData = new FormData();
    formData.append("title", title); // 문의 제목
    formData.append("content", content); //문의 내용
    formData.append("envName", envName); //문의 질문 분야

    for (const file of files) {
      formData.append("files", file);
    }

    const fetchResult = await fetch(
      "http://localhost:8080/api/question/write",
      {
        method: "POST",
        headers: {
          //TODO: jwt 기능 생길 시 사용
          // Authorization: jwt,
        },
        body: formData,
      },
    );

    const questionAddResult = await fetchResult.json();
    return questionAddResult;
  } catch (e) {
    return {
      result: false,
      error: "서비스 잠시 중단 되었습니다. 잠시 후 다시 시도해주세요",
    };
  }
};
