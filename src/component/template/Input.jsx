import style from "./css/input.module.css";

export const Input = ({ label, id, type = "text", children, ...props }) => {
  return (
    <>
      <div className={style.labelarea}>
        <label htmlFor={id}>{label}</label>
      </div>
      <div className={style.inputarea}>
        <input id={id} className={style.input} type={type} {...props} />
        {children}
      </div>
    </>
  );
};
