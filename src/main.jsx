import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import SurveyMain from "./component/client-survey/client-response-survey/SurveyMain.jsx";
import SurveyCompleteMain from "./component/client-survey/client-response-survey-complete/SurveyCompleteMain.jsx";
import SurveyCancelMain from "./component/client-survey/client-response-cancel/SurveyCancelMain.jsx";
import SurveyListMain from "./component/client-survey/client-survey-list/SurveyListMain.jsx";
import SuperUserSurveyListMain from "./component/super-user-survey-list/SuperUserSurveyListMain.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SuperUserSurveyListMain />
  </StrictMode>,
);
