import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { REGEX } from "../../../utils/regex.js";
import {
  emailDuplicateFetch,
  idDuplicateFetch,
  userRegistFetch,
} from "../../../https/user/userRegistFetch.js";
import { loginPageActions } from "../../../toolkit/slices/loginPageSlice.js";

const passwordValidator = (password) => {
  const isSizeValid = REGEX.size.test(password);
  const isNumberValid = REGEX.number.test(password);
  const isSpecialValid = REGEX.specialChar.test(password);
  const isUpperLowerValid = REGEX.upperLowerCase.test(password);

  if (isSizeValid && isNumberValid && isSpecialValid && isUpperLowerValid) {
    return { error: false, content: "사용 가능한 비밀번호입니다." };
  }

  return {
    size: { error: !isSizeValid, content: "8자리 이상" },
    number: { error: !isNumberValid, content: "숫자 포함" },
    special: { error: !isSpecialValid, content: "특수문자 포함" },
    upperLowerCase: {
      error: !isUpperLowerValid,
      content: "영문 대소문자 포함",
    },
  };
};

export const useSignUpForm = (role) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const formRef = useRef({});
  const idTimerRef = useRef();
  const emailTimerRef = useRef();

  const [message, setMessage] = useState({
    id: null,
    email: null,
    password: null,
    confirmPassword: null,
  });

  const onChangeIdHandler = () => {
    const idValue = formRef.current.id?.value || "";

    if (idTimerRef.current) {
      clearTimeout(idTimerRef.current);
    }

    if (idValue === "") {
      setMessage((prev) => ({ ...prev, id: null }));
      return;
    }

    if (!REGEX.engAndNum.test(idValue)) {
      setMessage((prev) => ({
        ...prev,
        id: { error: true, content: "영문과 숫자로만 구성" },
      }));
      return;
    }

    setMessage((prev) => ({ ...prev, id: { error: false, content: "" } }));

    idTimerRef.current = setTimeout(async () => {
      const fetchResult = await idDuplicateFetch(idValue);
      if (fetchResult?.error === true && fetchResult?.content) {
        alert(fetchResult?.content);
        return;
      }
      setMessage((prev) => ({
        ...prev,
        id: { error: fetchResult.error, content: fetchResult.message },
      }));
    }, 500);
  };

  const onChangeEmailHandler = () => {
    const emailValue = formRef.current.email?.value || "";

    if (emailTimerRef.current) {
      clearTimeout(emailTimerRef.current);
    }

    if (emailValue === "") {
      setMessage((prev) => ({ ...prev, email: null }));
      return;
    }

    if (!REGEX.email.test(emailValue)) {
      setMessage((prev) => ({
        ...prev,
        email: { error: true, content: "이메일 형식이 아닙니다." },
      }));
      return;
    }

    setMessage((prev) => ({ ...prev, email: { error: false, content: "" } }));

    emailTimerRef.current = setTimeout(async () => {
      const fetchResult = await emailDuplicateFetch(emailValue);
      if (fetchResult?.error === true && fetchResult?.content) {
        alert(fetchResult?.content);
        return;
      }

      setMessage((prev) => ({
        ...prev,
        email: { error: fetchResult.error, content: fetchResult.message },
      }));
    }, 500);
  };

  const confirmPasswordCheck = (password, confirmPassword) => {
    if (!password || !confirmPassword) {
      setMessage((prev) => ({ ...prev, confirmPassword: null }));
      return;
    }
    const isMatch = password === confirmPassword;
    setMessage((prev) => ({
      ...prev,
      confirmPassword: {
        error: !isMatch,
        content: isMatch
          ? "비밀번호가 일치합니다."
          : "비밀번호가 일치하지 않습니다.",
      },
    }));
  };

  const onChangePasswordHandler = () => {
    const password = formRef.current.password?.value || "";
    const confirmPassword = formRef.current.confirmPassword?.value || "";

    if (password === "") {
      setMessage((prev) => ({ ...prev, password: null }));
      confirmPasswordCheck(password, confirmPassword);
      return;
    }

    const passwordResult = passwordValidator(password);
    setMessage((prev) => ({ ...prev, password: passwordResult }));

    confirmPasswordCheck(password, confirmPassword);
  };

  const onChangeConfirmPasswordHandler = () => {
    confirmPasswordCheck(
      formRef.current.password?.value || "",
      formRef.current.confirmPassword?.value || "",
    );
  };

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
  };
};
