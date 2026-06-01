import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { REGEX } from "../../utils/regex.js";
import {
  emailDuplicateFetch,
  idDuplicateFetch,
  userRegistFetch,
  emailAuthCodeSendFetch,
  emailAuthCodeCheckFetch,
} from "../../https/user/userRegistFetch.js";
import { loginPageActions } from "../../toolkit/slices/loginPageSlice.js";

export const passwordValidator = (password) => {
  const isSizeValid = REGEX.SIZE.test(password);
  const isNumberValid = REGEX.NUMBER.test(password);
  const isSpecialValid = REGEX.SPECIAL_CHAR.test(password);
  const isUpperLowerValid = REGEX.UPPER_LOWER.test(password);

  if (isSizeValid && isNumberValid && isSpecialValid && isUpperLowerValid) {
    return { error: false, content: "사용 가능한 비밀번호입니다." };
  }

  return {
    upperLowerCase: { error: !isUpperLowerValid, content: "영문 대소문자" },
    number: { error: !isNumberValid, content: "숫자" },
    special: { error: !isSpecialValid, content: "특수문자" },
    size: { error: !isSizeValid, content: "8자리 이상" },
  };
};

export const useSignUpForm = (role) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const formRef = useRef({});
  const idTimerRef = useRef();
  const emailTimerRef = useRef();
  const passwordTimerRef = useRef();
  const confirmPasswordTimerRef = useRef();

  const [message, setMessage] = useState({
    id: null,
    email: null,
    password: null,
    confirmPassword: null,
    authenticateCode: null,
  });

  const onChangeIdHandler = () => {
    const idValue = formRef.current.id?.value || "";

    if (idTimerRef.current) {
      clearTimeout(idTimerRef.current);
    }

    if (message.id !== null) {
      setMessage((prev) => ({ ...prev, id: null }));
    }

    if (idValue === "") {
      return;
    }

    idTimerRef.current = setTimeout(async () => {
      if (!REGEX.ID.test(idValue)) {
        setMessage((prev) => ({
          ...prev,
          id: { error: true, content: "영문, 숫자로만 구성된 5자리 이상" },
        }));
        return;
      }

      const fetchResult = await idDuplicateFetch(idValue);
      if (fetchResult?.error === true && fetchResult?.content) {
        alert(fetchResult?.content);
        return;
      }

      setMessage((prev) => ({
        ...prev,
        id: { error: fetchResult.error, content: fetchResult.message },
      }));
    }, 700);
  };

  useEffect(() => {
    formRef.current.email?.nextElementSibling?.setAttribute(
      "disabled",
      "disabled",
    );
    formRef.current.authenticateCode?.nextElementSibling?.setAttribute(
      "disabled",
      "disabled",
    );
    formRef.current.authenticateCode?.setAttribute("disabled", "disabled");
    formRef.current.registButton?.setAttribute("disabled", "disabled");
  }, []);

  const onChangeEmailHandler = () => {
    const emailValue = formRef.current.email?.value || "";
    formRef.current.email?.nextElementSibling?.setAttribute(
      "disabled",
      "disabled",
    );
    formRef.current.authenticateCode?.nextElementSibling?.setAttribute(
      "disabled",
      "disabled",
    );
    formRef.current.authenticateCode?.setAttribute("disabled", "disabled");
    formRef.current.authenticateCode.value = "";
    setMessage((prev) => ({ ...prev, authenticateCode: null }));

    if (emailTimerRef.current) {
      clearTimeout(emailTimerRef.current);
    }

    if (message.email !== null) {
      setMessage((prev) => ({ ...prev, email: null }));
    }

    if (emailValue === "") {
      return;
    }

    emailTimerRef.current = setTimeout(async () => {
      if (!REGEX.EMAIL.test(emailValue)) {
        setMessage((prev) => ({
          ...prev,
          email: { error: true, content: "이메일 형식이 아닙니다." },
        }));

        return;
      }

      const fetchResult = await emailDuplicateFetch(emailValue);
      if (fetchResult?.error === true && fetchResult?.content) {
        alert(fetchResult?.content);
        return;
      }

      setMessage((prev) => ({
        ...prev,
        email: { error: fetchResult.error, content: fetchResult.message },
      }));

      if (!fetchResult?.error === true) {
        formRef.current.email?.nextElementSibling?.removeAttribute("disabled");
      }
    }, 700);
  };

  const onClickEmailAuthSendHandler = async () => {
    const emailValue = formRef.current.email?.value || "";

    const fetchResult = await emailAuthCodeSendFetch(emailValue);

    if (fetchResult?.error === true && fetchResult?.content) {
      alert(fetchResult?.content);
      return;
    }

    setMessage((prev) => ({
      ...prev,
      email: { error: fetchResult.error, content: fetchResult.message },
    }));

    formRef.current.email?.nextElementSibling?.setAttribute(
      "disabled",
      "disabled",
    );
    formRef.current.authenticateCode?.removeAttribute("disabled");
    formRef.current.authenticateCode?.nextElementSibling?.removeAttribute(
      "disabled",
    );
  };

  const onClickEmailAuthCheckHandler = async () => {
    const emailValue = formRef.current.email?.value || "";
    const authCodeValue = formRef.current.authenticateCode?.value || "";

    const fetchResult = await emailAuthCodeCheckFetch(
      emailValue,
      authCodeValue,
    );

    if (fetchResult?.error === true && fetchResult?.content) {
      alert(fetchResult?.content);
      return;
    }

    setMessage((prev) => ({
      ...prev,
      authenticateCode: {
        error: fetchResult.error,
        content: fetchResult.message,
      },
    }));

    formRef.current.email?.nextElementSibling?.setAttribute(
      "disabled",
      "disabled",
    );

    if (fetchResult?.error === false) {
      alert("이메일 인증이 완료되었습니다.");
      formRef.current.authenticateCode?.setAttribute("disabled", "disabled");
      formRef.current.authenticateCode?.nextElementSibling?.setAttribute(
        "disabled",
        "disabled",
      );
    }
  };

  const confirmPasswordCheck = (password, confirmPassword) => {
    if (!password || !confirmPassword) {
      return null;
    }
    const isMatch = password === confirmPassword;
    return {
      error: !isMatch,
      content: isMatch
        ? "비밀번호가 일치합니다."
        : "비밀번호가 일치하지 않습니다.",
    };
  };

  const onChangePasswordHandler = () => {
    const password = formRef.current.password?.value || "";
    const confirmPassword = formRef.current.confirmPassword?.value || "";

    if (passwordTimerRef.current) {
      clearTimeout(passwordTimerRef.current);
    }

    if (password === "") {
      return;
    }

    passwordTimerRef.current = setTimeout(() => {
      const passwordResult = passwordValidator(password);
      const confirmResult = confirmPasswordCheck(password, confirmPassword);

      setMessage((prev) => ({
        ...prev,
        password: passwordResult,
        confirmPassword: confirmResult,
      }));
    }, 200);
  };

  const onChangeConfirmPasswordHandler = () => {
    const password = formRef.current.password?.value || "";
    const confirmPassword = formRef.current.confirmPassword?.value || "";

    if (confirmPasswordTimerRef.current) {
      clearTimeout(confirmPasswordTimerRef.current);
    }

    if (message.confirmPassword !== null) {
      setMessage((prev) => ({ ...prev, confirmPassword: null }));
    }

    if (confirmPassword === "") {
      return;
    }

    confirmPasswordTimerRef.current = setTimeout(() => {
      const confirmResult = confirmPasswordCheck(password, confirmPassword);
      setMessage((prev) => ({ ...prev, confirmPassword: confirmResult }));
    }, 500);
  };

  useEffect(() => {
    const hasValidError =
      message.id?.error ||
      message.email?.error ||
      message.confirmPassword?.error;

    const hasPasswordError = !message.password
      ? true
      : message.password?.error === true
        ? message.password.error
        : Object.values(message.password).some((item) => item?.error === true);

    if (
      !hasValidError &&
      !hasPasswordError &&
      message.authenticateCode?.error === false
    ) {
      formRef.current.registButton?.removeAttribute("disabled");
    } else {
      formRef.current.registButton?.setAttribute("disabled", "disabled");
    }
  }, [message, formRef]);

  const onClickRegistHandler = async (e) => {
    e.preventDefault();

    if (message.id?.error || message.email?.error) {
      alert(message.id?.content || message.email?.content);
      return;
    }

    const hasValidError =
      message.id?.error ||
      message.email?.error ||
      message.confirmPassword?.error;

    const hasPasswordError = !message.password
      ? true
      : message.password?.error === true
        ? message.password.error
        : Object.values(message.password).some((item) => item?.error === true);

    if (hasValidError || hasPasswordError) {
      alert("입력한 정보를 확인해주세요.");
      return;
    }

    if (message.authenticateCode?.error !== false) {
      alert("이메일 인증을 완료해주세요.");
      return;
    }

    const fetchResult = await userRegistFetch(
      formRef.current.id?.value,
      formRef.current.email?.value,
      formRef.current.name?.value,
      formRef.current.password?.value,
      formRef.current.companyName?.value,
      formRef.current.profile?.files || [],
      role,
    );

    if (fetchResult?.error === true) {
      alert(fetchResult?.content);
      return;
    }

    if (!fetchResult?.error) {
      if (fetchResult.message) {
        alert(fetchResult.message);
      }

      navigate("/");
      dispatch(loginPageActions.openModal());
    }
  };

  return {
    formRef,
    message,
    onChangeIdHandler,
    onChangeEmailHandler,
    onChangePasswordHandler,
    onChangeConfirmPasswordHandler,
    onClickRegistHandler,
    onClickEmailAuthSendHandler,
    onClickEmailAuthCheckHandler,
  };
};
