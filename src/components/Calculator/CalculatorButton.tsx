import { cn } from "@/lib/utils";

interface CalculatorButtonProps {
  value: string;
  onClick: () => void;
  className?: string;
  isGreen?: boolean;
}

const CalculatorButton = ({ value, onClick, className, isGreen }: CalculatorButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-16 h-16 rounded-full text-white text-2xl font-light",
        "transition-colors duration-200",
        isGreen 
          ? "bg-calc-green hover:bg-calc-green-hover"
          : "bg-calc-button hover:bg-calc-button-hover",
        className
      )}
    >
      {value}
    </button>
  );
};

export default CalculatorButton;