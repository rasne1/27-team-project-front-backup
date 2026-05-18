import { configureStore } from "@reduxjs/toolkit";
import { userSlice } from "./slices/userSlice.js";
import { Provider } from "react-redux";
import { uiSlice } from "./slices/uiSlice.js";
import { loginPageSlice } from "./slices/loginPageSlice.js";

import { surveySlice } from "./slices/surveySlice.js";
import { faqSlice } from "./slices/faqSlice.js";
import { questionSlice } from "./slices/questionSlice.js";
import { surveySlice } from "./slices/surveySlice";

const toolkitStore = configureStore({
  reducer: {
    ui: uiSlice.reducer,
    user: userSlice.reducer,
    login: loginPageSlice.reducer,
    faq: faqSlice.reducer,
    question: questionSlice.reducer,
    survey: surveySlice.reducer,
  },
});

export const ToolkitProvider = ({ children }) => {
  return <Provider store={toolkitStore}>{children}</Provider>;
};
