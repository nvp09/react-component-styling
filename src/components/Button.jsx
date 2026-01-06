/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
// Start coding here

function Button({ type }) {
  const styles = {
    primary: css`
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 2rem;
      width: 171.19px;
      height: 50px;
      background-color: #074ee8;
      border-radius: 0.125rem;
      &:hover {
        background-color: red;
      }
      &:active {
        background-color: green;
      }
    `,
    secondary: css`
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 2rem;
      width: 171.19px;
      height: 50px;
      background-color: #07a4e8;
      border-radius: 0.125rem;
      &:hover {
        background-color: red;
      }
      &:active {
        background-color: green;
      }
    `,
  };

  return <button css={styles[type]}>Large</button>;
}

export default Button;
