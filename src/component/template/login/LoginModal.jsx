import styles from './css/LoginModal.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { loginPageActions } from '../../../toolkit/slices/loginPageSlice';

import { FindIdView } from './FindIdView';
import { FindPasswordView } from './FindPasswordView';
import { SignUpView } from './SignUpView';
import { LoginView } from './LoginView';

export const LoginModal = () => {
  const { isOpen, view } = useSelector((state) => state.login);

  const loginDispatch = useDispatch();

  if (!isOpen) {
    return <></>;
  }

  const renderContent = () => {
    switch (view) {
      case 'FIND_ID':
        return <FindIdView />;
      case 'FIND_PW':
        return <FindPasswordView />;
      case 'SIGN_UP':
        return <SignUpView />;
      default:
        return <LoginView />;
    }
  };

  return (
    <div
      className={styles.overlay}
      onClick={() => loginDispatch(loginPageActions.closeModal())}
    >
      <div className={styles.card} onClick={(event) => event.stopPropagation()}>
        {renderContent()}
      </div>
      <button
        className={styles.closeBtn}
        onClick={() => loginDispatch(loginPageActions.closeModal())}
      >
        ×
      </button>
    </div>
  );
};
