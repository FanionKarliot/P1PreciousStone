import type React from "react";

interface ButtonProps {
  icon?: React.ReactNode | null;
  label: string;
  type?: "button" | "submit" | "reset";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export function Button({ icon, label, type, onClick }: ButtonProps) {
  return (
    <>
      <button 
        type={type} 
        onClick={onClick}
        className="md:flex items-center space-x-2 px-5 py-2 bg-(--color-primary) hover:bg-(--color-primary-light) text-white rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl cursor-pointer w-full">
        <span className="m-auto">
        {icon && <div className="text-lg">{icon}</div>}
        {label && <span className="font-semibold">{label}</span>}
          
        </span>
      </button>
    </>
  );
}
