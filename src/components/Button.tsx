import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
};

export default function Button({
  children,
  className = "",
  variant = "primary",
  fullWidth = false,
  ...props
}: ButtonProps) {
  const baseStyles =
    "px-6 py-3 rounded-xl font-bold font-gaming transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-sm disabled:opacity-50 disabled:cursor-not-allowed border-b-4";
  
  const variants = {
    primary: "bg-purple-600 hover:bg-purple-500 text-white border-purple-800 shadow-purple-500/30",
    secondary: "bg-pink-600 hover:bg-pink-500 text-white border-pink-800 shadow-pink-500/30",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
