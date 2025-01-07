import { useState } from "react";
import CalculatorButton from "./CalculatorButton";
import CalculatorDisplay from "./CalculatorDisplay";
import TopBar from "./TopBar";
import { toast } from "sonner";

const Calculator = () => {
  const [display, setDisplay] = useState("0");
  const [expression, setExpression] = useState("");
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num: string) => {
    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display + num);
    }
  };

  const handleOperator = (op: string) => {
    setExpression(display + " " + op);
    setNewNumber(true);
  };

  const handleEquals = () => {
    try {
      const result = eval(expression + display);
      setDisplay(String(result));
      setExpression("");
      setNewNumber(true);
    } catch (error) {
      toast.error("Invalid expression");
    }
  };

  const handleClear = () => {
    setDisplay("0");
    setExpression("");
    setNewNumber(true);
  };

  const handlePercent = () => {
    const num = parseFloat(display) / 100;
    setDisplay(String(num));
    setNewNumber(true);
  };

  const handlePlusMinus = () => {
    setDisplay(String(-parseFloat(display)));
  };

  return (
    <div className="min-h-screen bg-calc-bg flex flex-col">
      <TopBar />
      <CalculatorDisplay value={display} expression={expression} />
      
      <div className="flex-1 flex flex-col items-center gap-4 p-4">
        <div className="grid grid-cols-4 gap-4">
          <CalculatorButton value="C" onClick={handleClear} />
          <CalculatorButton value="( )" onClick={() => {}} />
          <CalculatorButton value="%" onClick={handlePercent} />
          <CalculatorButton value="÷" onClick={() => handleOperator("/")} />
          
          <CalculatorButton value="7" onClick={() => handleNumber("7")} />
          <CalculatorButton value="8" onClick={() => handleNumber("8")} />
          <CalculatorButton value="9" onClick={() => handleNumber("9")} />
          <CalculatorButton value="×" onClick={() => handleOperator("*")} />
          
          <CalculatorButton value="4" onClick={() => handleNumber("4")} />
          <CalculatorButton value="5" onClick={() => handleNumber("5")} />
          <CalculatorButton value="6" onClick={() => handleNumber("6")} />
          <CalculatorButton value="-" onClick={() => handleOperator("-")} />
          
          <CalculatorButton value="1" onClick={() => handleNumber("1")} />
          <CalculatorButton value="2" onClick={() => handleNumber("2")} />
          <CalculatorButton value="3" onClick={() => handleNumber("3")} />
          <CalculatorButton value="+" onClick={() => handleOperator("+")} />
          
          <CalculatorButton value="+/-" onClick={handlePlusMinus} />
          <CalculatorButton value="0" onClick={() => handleNumber("0")} />
          <CalculatorButton value="." onClick={() => handleNumber(".")} />
          <CalculatorButton value="=" onClick={handleEquals} isGreen={true} />
        </div>
      </div>
    </div>
  );
};

export default Calculator;