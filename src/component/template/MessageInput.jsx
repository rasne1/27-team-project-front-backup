import style from "./css/input.module.css";
import { isArray, isObject, isString } from "../../utils/typeCheckUtils.js";

export const MessageInput = ({
  label,
  id,
  message,
  type = "text",
  children,
  ...props
}) => {
  const returnMessage = () => {
    if (!message) {
      return null;
    }

    if (isObject(message) && !("content" in message)) {
      return Object.entries(message).map(([key, item]) => {
        if (!item.content) {
          return null;
        }

        const className =
          item.error === true ? style.errormessage : style.successmessage;
        return (
          <span className={`${style.messageSpan} ${className}`} key={key}>
            {item.content}
          </span>
        );
      });
    }

    const { error, content } = message;
    const className =
      error === true ? style.errormessage : style.successmessage;

    if (isString(content)) {
      return (
        <span className={`${style.messageSpan} ${className}`}>{content}</span>
      );
    }
    if (isObject(content)) {
      return Object.entries(content).map(([key, item]) => (
        <span className={`${style.messageSpan} ${className}`} key={key}>
          {item}
        </span>
      ));
    }
    if (isArray(content)) {
      return content.map((item, index) => (
        <span className={`${style.messageSpan} ${className}`} key={index}>
          {item}
        </span>
      ));
    }
  };

  return (
    <>
      <div className={style.labelarea}>
        <label htmlFor={id}>{label}</label>
        {returnMessage()}
      </div>
      <div className={style.inputarea}>
        <input id={id} className={style.input} type={type} {...props} />
        {children}
      </div>
    </>
  );
};
