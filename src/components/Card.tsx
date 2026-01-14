import React from "react";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  title?: string;
} & React.HTMLAttributes<HTMLDivElement>;

export default function Card({ children, className = "", title, ...props }: CardProps) {
  return (
    <div className={`glass-panel p-6 rounded-2xl ${className}`} {...props}>
      {title && (
        <h3 className="text-xl font-bold font-gaming mb-4 text-purple-200 border-b border-purple-500/30 pb-2">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
}
