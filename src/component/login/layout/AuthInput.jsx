import styles from '../css/LoginModal.module.css';

export const AuthInput = ({ label, type = 'text', errorMessage, ...props }) => {
  return (
    <div className={styles.inputGroup}>
      <label>{label}</label>
      <span>{errorMessage}</span>
      <input type={type} className={styles.input} {...props} />
    </div>
  );
};
