import { configureStore } from "@reduxjs/toolkit";
import { userSlice } from "./slices/userSlice.js";
import { Provider } from "react-redux";
import { uiSlice } from "./slices/uiSlice.js";
import { loginPageSlice } from "./slices/loginPageSlice.js";
import { categorySlice } from "./slices/categorySlice.js";
import { surveySlice } from "./slices/surveySlice.js";

const toolkitStore = configureStore({
  reducer: {
    ui: uiSlice.reducer,
    user: userSlice.reducer,
    login: loginPageSlice.reducer,
    category: categorySlice.reducer,
    survey: surveySlice.reducer,
  },
});

export const ToolkitProvider = ({ children }) => {
  return <Provider store={toolkitStore}>{children}</Provider>;
};
