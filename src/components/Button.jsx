// Start coding here

import React from "react";

export const Button = ({ label, colorBg }) => {
  return (
    <button style={{ background: colorBg, color: "#fff" }}>{label}</button>
  );
};
