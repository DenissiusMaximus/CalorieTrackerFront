import {
  forwardRef,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Search from "../assets/search.svg?react";
import Arrow from "../assets/arrow.svg?react";
import Check from "../assets/check.svg?react";
import { cn } from "../utils/func";

interface SelectOption {
  label: string;
  value: string | number;
}

interface SelectProps {
  name: string;
  options: SelectOption[];
  value?: string | number;
  onChange?: (value: string | number) => void;
  onBlur?: () => void;
  error?: string;
  label?: string;
  placeholder?: string;
  className?: string;
}

const SelectSearch = forwardRef<HTMLInputElement, SelectProps>(
  (
    {
      name,
      options,
      value,
      onChange,
      onBlur,
      error,
      label,
      placeholder,
      className,
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedOption, setSelectedOption] = useState<SelectOption | null>(
      null
    );
    const [openUpward, setOpenUpward] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
      if (value) {
        const option = options.find((opt) => opt.value === value);
        setSelectedOption(option || null);
      } else {
        setSelectedOption(null);
      }
    }, [value, options]);

    useLayoutEffect(() => {
      if (isOpen && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        const spaceAbove = rect.top;
        setOpenUpward(spaceBelow < 200 && spaceAbove > spaceBelow);
      }
    }, [isOpen]);

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
          setSearchTerm("");
          onBlur?.();
        }
      };

      document.addEventListener("mousedown", handleClickOutside);

      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [onBlur]);

    const filteredOptions = options.filter((option) =>
      option.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleOptionClick = (option: SelectOption) => {
      setSelectedOption(option);
      onChange?.(option.value);
      setSearchTerm("");
      setIsOpen(false);
    };

    return (
      <div className="w-full relative" ref={containerRef}>
        <div
          className={cn(
            "relative flex items-center px-3 gap-3 rounded-[10px] h-14 transition-all duration-200 cursor-pointer border-2 bg-white",
            error
              ? "border-red-500"
              : isOpen
              ? "border-brand-50"
              : "shadow-brand-50 border-white",
            className
          )}
          onMouseDown={(e) => {
            e.stopPropagation();
            setIsOpen((prev) => !prev);

            if (!isOpen) {
              setTimeout(() => inputRef.current?.focus(), 100);
            }
          }}
        >
          <Search className="w-5 h-5 text-gray-500" />
          <div className="flex-1 flex flex-col justify-center">
            <input
              ref={(node) => {
                if (typeof ref === "function") {
                  ref(node);
                } else if (ref) {
                  ref.current = node;
                }
                inputRef.current = node;
              }}
              type="text"
              value={isOpen ? searchTerm : selectedOption?.label || ""}
              readOnly={!isOpen}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                if (!isOpen) setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
              placeholder={selectedOption ? "" : placeholder}
              className="w-full bg-transparent outline-none text-gray-900 caret-brand-50 placeholder:text-gray-500 text-base"
            />
          </div>
          <Arrow
            className={cn(
              "w-5 h-5 text-gray-500 transition-transform duration-200",
              isOpen ? "rotate-90" : "rotate-270"
            )}
          />
          {label && (
            <label
              htmlFor={name}
              className={cn(
                "absolute bg-white text-gray-500 px-1 transition-all duration-200 z-10 pointer-events-none",
                selectedOption || isOpen || searchTerm
                  ? "-top-3 left-4 text-xs text-brand-50"
                  : "top-1/2 left-10 -translate-y-1/2 text-base"
              )}
            >
              {label}
            </label>
          )}
        </div>
        {error && <p className="text-red-500 text-xs mt-1 ml-3">{error}</p>}
        {isOpen && (
          <div
            className={cn(
              "absolute z-50 w-full bg-white border border-gray-200 rounded-[10px] shadow-lg max-h-60 overflow-auto animate-in fade-in-0 zoom-in-95",
              openUpward ? "bottom-[calc(100%+8px)]" : "mt-2"
            )}
          >
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-3 text-sm text-gray-500 text-center">
                No options found
              </div>
            ) : (
              filteredOptions.map((option) => (
                <div
                  key={option.value}
                  className={cn(
                    "px-4 py-3 flex justify-between items-center cursor-pointer transition-colors duration-150 text-sm",
                    option.value === value
                      ? "bg-brand-50 text-white"
                      : "hover:bg-gray-100 active:bg-gray-100 text-gray-900"
                  )}
                  onMouseDown={() => handleOptionClick(option)}
                >
                  {option.label}
                  {option.value === value && <Check className="w-4 h-4" />}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    );
  }
);

export default SelectSearch;
