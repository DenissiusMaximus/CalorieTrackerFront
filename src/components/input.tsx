import React, { useRef, useState } from "react";
import Eye from "../assets/eye.svg";
import EyeSlash from "../assets/eye_slash.svg";
import { cn } from "../utils";

interface InputProps {
  name: string;
  type?: "text" | "number" | "password";
  icon?: React.ReactNode | string;
  placeholder?: string;
  label?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

const Input = ({
  name,
  className,
  icon,
  type = "text",
  value,
  label,
  placeholder,
  onChange,
}: InputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFocus = () => setIsFocused(true);

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    if (label && e.target.value) {
      return;
    }

    setIsFocused(false);
  };

  const handleContainerClick = () => {
    if (document.activeElement === inputRef.current) return;
    inputRef.current?.focus();
  };

  const togglePasswordVisibility = () => {
    setIsPasswordVisible((prev) => !prev);
  };

  const inputType = type === "password" && isPasswordVisible ? "text" : type;

  return (
    <div
      onClick={handleContainerClick}
      className={cn(
        "relative flex items-center px-3 gap-3 rounded-[10px] h-14 transition-all duration-200 cursor-text",
        isFocused
          ? "border-2 border-brand-50"
          : "shadow-brand-50 border-2 border-white",
        className
      )}
    >
      {icon && typeof icon == "string" && (
        <img src={icon as string} alt="icon" className="w-6 h-6" />
      )}
      {icon && typeof icon != "string" && (
        <div className="w-6 h-6 flex items-center justify-center text-gray-500">
          {icon}
        </div>
      )}

      <input
        ref={inputRef}
        id={name}
        name={name}
        type={inputType}
        value={value}
        onChange={onChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        placeholder={placeholder}
        className="w-full bg-transparent outline-none text-gray-900 caret-brand-50 placeholder:text-gray-500"
      />

      {label && !placeholder && (
        <label
          htmlFor={name}
          className={cn(
            "absolute bg-white text-gray-500 px-1 transition-all duration-200 z-10 pointer-events-none",
            isFocused || value
              ? "-top-3 left-4 text-sm text-brand-50!"
              : icon
              ? "top-1/2 left-10 -translate-y-1/2 text-base"
              : "top-1/2 left-2 -translate-y-1/2 text-base"
          )}
        >
          {label}
        </label>
      )}

      {type === "password" && (
        <button onClick={togglePasswordVisibility} type="button">
          <img
            src={isPasswordVisible ? Eye : EyeSlash}
            alt="eye"
            className="inline-block w-6 h-6"
          />
        </button>
      )}
    </div>
  );
};

export default Input;
