import style from "./css/input.module.css";
import { isArray, isObject, isString } from "../../utils/typeCheckUtils.js";

export const Input = ({ label, id, message, type = "text", ...props }) => {
  const returnMessage = () => {
    if (!message) {
      return;
    }

    if (isObject(message) && !("content" in message)) {
      return Object.entries(message).map(([key, item]) => {
        if (!item.content) {
          return null;
        }

        const className =
          item.error === true ? style.errormessage : style.successmessage;

        return (
          <span className={className} key={key}>
            {item.content}
          </span>
        );
      });
    }

    const { error, content } = message;

    const className =
      error === true ? style.errormessage : style.successmessage;

    if (isString(content)) {
      return <span className={className}>{content}</span>;
    } else if (isObject(content)) {
      return Object.entries(content).map(([key, item]) => (
        <span className={className} key={key}>
          {item}
        </span>
      ));
    } else if (isArray(content)) {
      return content.map((item, index) => (
        <span className={className} key={index}>
          {item}
        </span>
      ));
    }
  };

  return (
    <div>
      <div className={style.labelarea}>
        <label htmlFor={id}>{label}</label>
        <div>{returnMessage()}</div>
      </div>
      <input id={id} className={style.input} type={type} {...props} />
    </div>
  );
};
