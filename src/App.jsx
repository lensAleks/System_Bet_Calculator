import React, { useState } from "react";
import InputForm from "./components/InputForm";
import Results from "./components/Results";
import calculate  from "./utils/calculator";
import "./App.css";

function App() {
  const [results, setResults] = useState([]);
  const [odds, setOdds] = useState([]);

  const handleCalculate = (params) => {
      const payoutResults = calculate(params);
      setOdds(params.odds);
      setResults(payoutResults);
    };


const handleSystemChange = () => {
  setResults([]); 
};

  return (
    <div style={{ padding: "20px" }}>
      <h2>System Bet Calculator</h2>
      <InputForm onCalculate={handleCalculate} onSystemChange={handleSystemChange}/>
      <Results results={results} odds={odds} />
    </div>
  );
}

export default App;
