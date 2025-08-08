import React from "react";
import { css } from '@emotion/react';

const buttonStyles = {
    base: css`
    padding: 12px 24px;
    font-size: 16px;
    font-weight: 600;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s ease;
    color: #fff;

    &:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    &:active {
      transform: translateY(0);
    }
  `
};

export const Button = ({ label, colorBg }) => {
    if (colorBg) {
        return (
            <button css={[buttonStyles.base, css`background: ${colorBg};`]}>
                {label}
            </button>
        );
    }

    return null;
};