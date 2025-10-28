import React from "react";
import { css } from "@emotion/react";

const buttonStyle = css`
  background-color: #007bff;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;

  &:hover {
    background-color: #0056b3;
  }
`;

export const ExampleButton = ({ label, onClickHandler }) => {
  return (
    <button onClick={onClickHandler} css={buttonStyle}>
      {label}
    </button>
  );
};
