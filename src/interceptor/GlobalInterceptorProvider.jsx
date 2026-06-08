import { useCallback, useEffect } from "react";
import { useDispatch } from "react-redux";
import { loginPageActions } from "../toolkit/slices/loginPageSlice";
import { registerFetchInterceptor } from "../component/login/utils/fetchWrapper";

let isAlerting = false;

export const GlobalInterceptorProvider = ({ children }) => {
  const dispatch = useDispatch();

  const handleAuthError = useCallback(
    (status, resultObj) => {
      if (isAlerting) return;

      if (status === 401 || status === 403) {
        isAlerting = true;

        if (status === 401) {
          const resolvedMessage =
            resultObj?.message || "로그인이 필요한 서비스입니다.";
          resultObj.message = resolvedMessage;
          dispatch(loginPageActions.openModal());
        } else if (status === 403) {
          const resolvedMessage = resultObj?.message || "접근 권한이 없습니다.";
          resultObj.message = resolvedMessage;
          window.location.replace("/");
        }

        setTimeout(() => {
          isAlerting = false;
        }, 1000);
      }
    },
    [dispatch],
  );

  useEffect(() => {
    registerFetchInterceptor(handleAuthError);

    return () => {
      registerFetchInterceptor(null);
    };
  }, [handleAuthError]);

  return children;
};
