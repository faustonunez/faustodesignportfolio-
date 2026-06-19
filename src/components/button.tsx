interface ButtonProps {
  label: string;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary";
}

export const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  className,
  variant = "primary",
}) => {
  const base = "group px-4 py-2 rounded-full transition-colors";
  const styles = {
    primary: "bg-black hover:bg-brand-secondary-40",
    secondary: "border border-brand-secondary-100-text hover:bg-black",
  };
  const textStyles = {
    primary: "text-white",
    secondary: "text-brand-secondary-100-text group-hover:text-white transition-colors",
  };

  return (
    <button onClick={onClick} className={`${base} ${styles[variant]} ${className ?? ""}`}>
      <p className={textStyles[variant]}>{label}</p>
    </button>
  );
};
