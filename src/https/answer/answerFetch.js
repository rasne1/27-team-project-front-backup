export const fetchAddAnswer = async (qnaId, content, ansFiles, topAnsId) => {
  const formData = new FormData();
  formData.append("qnaId", qnaId);
  formData.append("ansContent", content);
  for (const file of ansFiles) {
    formData.append("ansFiles", file);
  }

  if (topAnsId && topAnsId !== null) {
    formData.append("topAnsId", topAnsId);
  }
  try {
    const fetchResult = await fetch(
      `http://${window.location.hostname}:8080/api/answer/write`,
      {
        method: "POST",
        headers: {
          Authorization: sessionStorage.getItem("accessToken") || "",
        },
        body: formData,
      },
    );

    const answerAddResult = await fetchResult.json();
    console.log(answerAddResult);

    return answerAddResult;
  } catch (e) {
    return {
      result: false,
      error: "서비스 잠시 중단 되었습니다. 잠시 후 다시 시도해주세요",
    };
  }
};
