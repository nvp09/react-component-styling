/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import sadIcon from "../assets/sad.png";
import alertCircleIcon from "../assets/alert-circle.png";
import alertTriangleIcon from "../assets/alert-triangle.png";
import checkCircleIcon from "../assets/check-circle.png";

const iconMap = {
  error: sadIcon,
  warning: alertTriangleIcon,
  info: alertCircleIcon,
  success: checkCircleIcon,
};

const baseAlert = css`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 13px;
  border: 1px solid transparent;
`;

const alertVariants = {
  error: css`
    background-color: #f3c8c7;
    color: #8b2626;
    border-color: #d59896;
  `,
  warning: css`
    background-color: #f5d6b7;
    color: #9a5a19;
    border-color: #e6b67b;
  `,
  info: css`
    background-color: #f2e2b9;
    color: #9a7419;
    border-color: #e0c77b;
  `,
  success: css`
    background-color: #cfe9d3;
    color: #2e6b43;
    border-color: #8ac79a;
  `,
};

const alertIcon = css`
  width: 16px;
  height: 16px;
`;

function Alert({ type = "info", text }) {
  const resolvedStyles = alertVariants[type] ?? alertVariants.info;
  const resolvedIcon = iconMap[type] ?? iconMap.info;

  return (
    <div css={[baseAlert, resolvedStyles]}>
      <img src={resolvedIcon} alt={`${type} icon`} width={16} height={16} css={alertIcon} />
      <span>{text}</span>
    </div>
  );
}

export default Alert;
