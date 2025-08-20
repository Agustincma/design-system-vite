import React from "react";

type ButtonProps = {
  label: string;
  onClick?: () => void;
};

export const Button = ({ label, onClick }: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "10px 20px",
        borderRadius: "8px",
        border: "none",
        background: "#0070f3",
        color: "white",
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
};
