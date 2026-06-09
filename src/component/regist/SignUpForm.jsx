import { Input } from "../template/Input.jsx";
import style from "../template/css/input.module.css";
import sign from "./css/signUpForm.module.css";
import { MessageInput } from "../template/MessageInput.jsx";
import { FileInput } from "../template/input/FileInput.jsx";
import { useNavigate } from "react-router-dom";

export const SignUpForm = ({ formProps }) => {
  const {
    formRef,
    message,
    onChangeIdHandler,
    onChangeEmailHandler,
    onChangePasswordHandler,
    onChangeConfirmPasswordHandler,
    onClickRegistHandler,
    onClickEmailAuthSendHandler,
    onClickEmailAuthCheckHandler,
  } = formProps;

  const navigate = useNavigate();

  const onClickMainHandler = () => {
    navigate("/");
  };

  return (
    <div className={sign.signFormSection}>
      <MessageInput
        id="id"
        label="아이디"
        ref={(el) => (formRef.current.id = el)}
        onChange={onChangeIdHandler}
        message={message.id}
        autocomplete="off"
      />
      <MessageInput
        id="email"
        label="이메일"
        type="email"
        ref={(el) => (formRef.current.email = el)}
        onChange={onChangeEmailHandler}
        message={message.email}
        autocomplete="off"
      >
        <button
          className={style.inputButton}
          onClick={onClickEmailAuthSendHandler}
        >
          코드 요청
        </button>
      </MessageInput>
      <MessageInput
        id="authentication-code"
        label="인증번호"
        ref={(el) => (formRef.current.authenticateCode = el)}
        message={message.authenticateCode}
      >
        <button
          className={style.inputButton}
          onClick={onClickEmailAuthCheckHandler}
        >
          인증
        </button>
      </MessageInput>
      <Input id="name" label="이름" ref={(el) => (formRef.current.name = el)} />
      <MessageInput
        id="password"
        label="비밀번호"
        type="password"
        ref={(el) => (formRef.current.password = el)}
        onChange={onChangePasswordHandler}
        message={message.password}
      />
      <MessageInput
        id="confirm-password"
        label="비밀번호 확인"
        type="password"
        ref={(el) => (formRef.current.confirmPassword = el)}
        onChange={onChangeConfirmPasswordHandler}
        message={message.confirmPassword}
      />
      <Input
        id="company-name"
        label="회사명"
        ref={(el) => (formRef.current.companyName = el)}
        autocomplete="off"
      />
      <FileInput
        id="profile"
        label="프로필 사진"
        multiple
        ref={(el) => (formRef.current.profile = el)}
      />

      <div className={sign.buttonRow}>
        <button onClick={onClickMainHandler}>메인으로</button>
        <button
          className={`ok-btn ${sign.okBtn}`}
          onClick={onClickRegistHandler}
          ref={(el) => (formRef.current.registButton = el)}
        >
          회원가입
        </button>
      </div>
    </div>
  );
};
