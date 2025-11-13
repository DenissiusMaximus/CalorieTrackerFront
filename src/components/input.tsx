import React, { useRef, useState, forwardRef } from "react";
import Eye from "../assets/eye.svg?react";
import EyeSlash from "../assets/eye_slash.svg?react";
import { cn } from "../utils/func";

interface InputProps {
  name: string;
  type?: "text" | "number" | "password";
  icon?: React.ReactNode | string;
  placeholder?: string;
  label?: string;
  error?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  className?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      name,
      className,
      icon,
      type = "text",
      value,
      label,
      placeholder,
      onChange,
      onBlur,
      error,
    }: InputProps,
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const internalInputRef = useRef<HTMLInputElement>(null);

    const handleFocus = () => setIsFocused(true);

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      if (label && e.target.value) {
        return;
      }
      setIsFocused(false);

      if (onBlur) {
        onBlur(e);
      }
    };

    const handleContainerClick = () => {
      if (document.activeElement === internalInputRef.current) return;
      internalInputRef.current?.focus();
    };

    const togglePasswordVisibility = () => {
      setIsPasswordVisible((prev) => !prev);
    };

    const inputType = type === "password" && isPasswordVisible ? "text" : type;

    return (
      <div className="w-full">
        <div
          onClick={handleContainerClick}
          className={cn(
              "relative flex items-center px-3 gap-3 rounded-[10px] h-14 transition-all duration-200 cursor-text border-2",
              error
                  ? "border-red-500"
                  : isFocused || value
                      ? "border-brand-50"
                      : "shadow-brand-50 border-white",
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
            ref={(e) => {
              if (typeof ref === "function") {
                ref(e);
              } else if (ref) {
                ref.current = e;
              }
              internalInputRef.current = e;
            }}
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
                  ? "-top-3 left-4 text-s"
                  : icon
                  ? "top-1/2 left-10 -translate-y-1/2 text-base"
                  : "top-1/2 left-2 -translate-y-1/2 text-base",
                error
                  ? "text-red-500!"
                  : isFocused || value
                  ? "text-brand-50!"
                  : ""
              )}
            >
              {label}
            </label>
          )}
          {type === "password" && (
            <button onClick={togglePasswordVisibility} type="button">
              {isPasswordVisible ? (
                <EyeSlash className="inline-block w-6 h-6 text-gray-500" />
              ) : (
                <Eye className="inline-block w-6 h-6 text-gray-500" />
              )}
            </button>
          )}
        </div>
        {error && <p className="text-red-500 text-xs mt-1 ml-3">{error}</p>}
      </div>
    );
  }
);

export default Input;
