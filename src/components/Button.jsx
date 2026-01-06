/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

const baseButton = css`
  padding: 10px 22px;
  font-size: 12px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-weight: 600;
  color: #ffffff;
  min-width: 68px;
  transition: transform 0.12s ease, box-shadow 0.12s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 14px rgba(0, 0, 0, 0.12);
  }
`;

const variants = {
  primary: css`
    background-color: #0b5bd4;
  `,
  secondary: css`
    background-color: #07a6e8;
  `,
  error: css`
    background-color: #d4524f;
  `,
  success: css`
    background-color: #1d9d7e;
  `,
};

function Button({ variant = "primary", children }) {
  const resolvedVariant = variants[variant] ?? variants.primary;

  return (
    <button type="button" css={[baseButton, resolvedVariant]}>
      {children}
    </button>
  );
}

export default Button;
