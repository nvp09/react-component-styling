// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

function Alert(props) {
  const { iconLocation, text, color, iconColor } = props;

  return (
    <div
      css={css`
        display: flex;
        justify: start;
        align-items: center;
        gap: 12px;
        padding: 5px;
        width: 100%;
        height: 50px;
        background-color: ${color};
        border-radius: 10px;
        margin-top: 10px;
      `}
    >
      {/* 👇️ local image */}
      <img
        src={iconLocation}
        alt="alert icon"
        css={css`
          width: 24px;
          height: 24px;
          fill: ${iconColor}
        `}
      />

      <span css={css`
            color: black;
            font-size: 16px;
            font-weight: bold;
            `}>
            This is {text} alert box
      </span>
    </div>
  );
}

export default Alert;
