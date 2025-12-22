interface ButtonProps {
  type: "button" | "submit" | "reset" | undefined;
  variant: "primary" | "secondary";
  className?: string;
  children?: React.ReactNode;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
}

const variantStyles: Record<string, string> = {
  primary:
    "border border-transparent bg-black/40 text-stone-100",
  secondary:
    "border border-gray-300 bg-indigo-200 text-slate-900",
};

const baseButtonStyles =
  "rounded-lg sm:w-auto px-4 py-2 " +
  "text-base font-medium " +
  "cursor-pointer transition-colors duration-[250ms] " +
  "hover:border-indigo-600 " +
  "focus:outline focus:outline-offset-0 focus:outline-[auto]";

const Button: React.FC<ButtonProps> = ({
  variant,
  children,
  type,
  disabled,
  className,
  onClick,
}) => {
  return (
    <button
      className={`${baseButtonStyles} 
        ${disabled ? "pointer-events-none opacity-50" : "cursor-pointer"} 
        ${variantStyles[variant]}
        ${className || ""}`}
      type={type}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
