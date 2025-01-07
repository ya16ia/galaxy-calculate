interface CalculatorDisplayProps {
  value: string;
  expression: string;
}

const CalculatorDisplay = ({ value, expression }: CalculatorDisplayProps) => {
  return (
    <div className="w-full h-48 flex flex-col justify-end items-end p-6 text-white">
      <div className="text-gray-400 text-2xl h-8 overflow-hidden">
        {expression}
      </div>
      <div className="text-5xl font-light mt-2 overflow-hidden">
        {value}
      </div>
    </div>
  );
};

export default CalculatorDisplay;