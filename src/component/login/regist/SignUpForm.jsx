import { Input } from "../../template/Input.jsx";

export const SignUpForm = ({ styles, formProps }) => {
  const {
    formRef,
    message,
    onChangeIdHandler,
    onChangeEmailHandler,
    onChangePasswordHandler,
    onChangeConfirmPasswordHandler,
    onClickRegistHandler,
  } = formProps;

  return (
    <div className={styles.signFormSection}>
      <h2 className={styles.title}>회원가입</h2>

      <Input
        id="id"
        label="아이디"
        ref={(el) => (formRef.current.id = el)}
        onChange={onChangeIdHandler}
        message={message.id}
      />
      <Input
        id="email"
        label="이메일"
        type="email"
        ref={(el) => (formRef.current.email = el)}
        onChange={onChangeEmailHandler}
        message={message.email}
      />
      <Input id="name" label="이름" ref={(el) => (formRef.current.name = el)} />
      <Input
        id="password"
        label="비밀번호"
        type="password"
        ref={(el) => (formRef.current.password = el)}
        onChange={onChangePasswordHandler}
        message={message.password}
      />
      <Input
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
      />
      <Input
        id="profile"
        label="프로필 사진"
        type="file"
        ref={(el) => (formRef.current.profile = el)}
      />

      <div className={styles.buttonRow}>
        <button className={styles.signUpBtn} onClick={onClickRegistHandler}>
          회원가입
        </button>
      </div>
    </div>
  );
};
