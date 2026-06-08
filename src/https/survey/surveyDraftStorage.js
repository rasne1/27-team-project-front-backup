const DRAFT_PREFIX = "survey-local-draft";
const EXPIRE_DAYS = 7;

export const getDraftKey = (userId, surveyId) => {
  return `${DRAFT_PREFIX}-${userId}-${surveyId}`;
};

export const saveLocalDraft = ({
  userId,
  surveyId,
  answers,
  currentQuestionIndex,
}) => {
  if (!userId || !surveyId) return;

  const draftData = {
    userId,
    surveyId,
    answers,
    currentQuestionIndex,
    savedAt: new Date().toISOString(),
  };

  localStorage.setItem(
    getDraftKey(userId, surveyId),
    JSON.stringify(draftData),
  );
};

export const getLocalDraft = (userId, surveyId) => {
  const key = getDraftKey(userId, surveyId);
  const saved = localStorage.getItem(key);

  if (!saved) return null;

  try {
    const draft = JSON.parse(saved);

    const savedTime = new Date(draft.savedAt).getTime();
    const now = Date.now();
    const expireTime = EXPIRE_DAYS * 24 * 60 * 60 * 1000;

    if (now - savedTime > expireTime) {
      localStorage.removeItem(key);
      return null;
    }

    return draft;
  } catch {
    localStorage.removeItem(key);
    return null;
  }
};

export const removeLocalDraft = (userId, surveyId) => {
  localStorage.removeItem(getDraftKey(userId, surveyId));
};
