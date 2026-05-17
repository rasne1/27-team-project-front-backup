export const fetchFaqByCategoryId = async (envId) => {
  const fetchResult = await fetch(
    `http://121.133.158.143:8080/api/faq/${envId}`,
  );
  try {
    const faqResult = await fetchResult.json();
    return faqResult;
  } catch (e) {
    return { error: "서비스 중지" };
  }
};

export const fetchFaqAdminList = async (envId) => {
  const fetchResult = await fetch(
    `http://121.133.158.143:8080/api/admin/faq/${envId}`,
  );
  try {
    const faqResult = await fetchResult.json();
    return faqResult;
  } catch (e) {
    return { error: "서비스 중지" };
  }
};

export const fetchRegisterFaq = async (faqId) => {
  await fetch(`http://121.133.158.143:8080/api/admin/faq/${faqId}`, {
    method: "POST",
  });
};

export const fetchUpdateFaq = async (fqId, envId, fqQuestion, fqAnswer) => {
  const formData = new FormData();
  formData.append("fqId", fqId);
  formData.append("fqQuestion", fqQuestion);
  formData.append("fqAnswer", fqAnswer);
  formData.append("envId", envId);
  const faqResponse = await fetch(
    `http://121.133.158.143:8080/api/admin/faq/update/${fqId}`,
    {
      method: "POST",
      body: formData,
    },
  );
  return await faqResponse.json();
};

export const fetchAddFaq = async (envId, fqQuestion, fqAnswer) => {
  const formData = new FormData();
  formData.append("fqQuestion", fqQuestion);
  formData.append("fqAnswer", fqAnswer);
  formData.append("envId", envId);
  const faqResponse = await fetch(
    `http://121.133.158.143:8080/api/admin/faq/write`,
    {
      method: "POST",
      body: formData,
    },
  );
  return await faqResponse.json();
};

export const fetchDeleteFaq = async (fqId) => {
  await fetch(`http://121.133.158.143:8080/api/admin/faq/delete/${fqId}`, {
    method: "POST",
  });
};

export const fetchCategoryList = async () => {
  const fetchResult = await fetch(
    `http://121.133.158.143:8080/api/faq/categoryList`,
  );
  try {
    const faqResult = await fetchResult.json();
    return faqResult;
  } catch (e) {
    return { error: "서비스 중지" };
  }
};

export const fetchQuestionsList = async () => {
  const fetchResult = await fetch(
    `http://121.133.158.143:8080/api/question/admin/questions`,
  );

  try {
    const faqResult = await fetchResult.json();
    return faqResult;
  } catch (e) {
    return { error: "서비스 중지" };
  }
};
