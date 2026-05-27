import style from "./css/input.module.css";

export const Input = ({
  label,
  id,
  type = "text",
  children,
  onEnter,
  onKeyDown,
  ...props
}) => {
  const handleKeyDown = (event) => {
    onKeyDown?.(event);

    if (
      !onEnter ||
      event.defaultPrevented ||
      event.key !== "Enter" ||
      event.nativeEvent.isComposing
    ) {
      return;
    }

    event.preventDefault();
    onEnter?.(event);
  };

  const inputElement =
    type === "select" ? (
      <select id={id} className={style.input} {...props}>
        {children}
      </select>
    ) : (
      <input
        id={id}
        className={style.input}
        type={type}
        onKeyDown={handleKeyDown}
        {...props}
      />
    );

  return (
    <>
      <div className={style.labelarea}>
        <label htmlFor={id}>{label}</label>
      </div>
      <div className={style.inputarea}>
        {inputElement}
        {type !== "select" && children}
      </div>
    </>
  );
};
