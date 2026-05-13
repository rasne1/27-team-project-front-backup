export const fetchParticipantList = async () => {
  const participantResponse = await fetch(
    "http://localhost:5173/survey-create",
  );
  console.log(participantResponse);

  const participantList = await participantResponse.json();
  console.log(participantList);

  return participantList;
};
