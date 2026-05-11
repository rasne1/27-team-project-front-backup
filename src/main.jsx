import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Main from "./component/client-survey/client-survey-list/Main.jsx";
import SurveyComplete from "./component/client-survey/client-response-survey-complete/SurveyComplete.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SurveyComplete />
  </StrictMode>,
);
