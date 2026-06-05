import { configureStore } from "@reduxjs/toolkit";
import { userSlice } from "./slices/userSlice.js";
import { Provider } from "react-redux";
import { uiSlice } from "./slices/uiSlice.js";
import { loginPageSlice } from "./slices/loginPageSlice.js";
import { surveySlice } from "./slices/surveySlice.js";
import { faqSlice } from "./slices/faqSlice.js";
import { questionSlice } from "./slices/questionSlice.js";
import { loginInfoSlice } from "./slices/loginInfoSlice.js";
import { downloadhistorySlice } from "./slices/downloadHistorySlice.js";

const toolkitStore = configureStore({
  reducer: {
    ui: uiSlice.reducer,
    user: userSlice.reducer,
    login: loginPageSlice.reducer,
    loginInfo: loginInfoSlice.reducer,
    faq: faqSlice.reducer,
    question: questionSlice.reducer,
    survey: surveySlice.reducer,
    history: downloadhistorySlice.reducer,
  },
});

export const ToolkitProvider = ({ children }) => {
  return <Provider store={toolkitStore}>{children}</Provider>;
};
