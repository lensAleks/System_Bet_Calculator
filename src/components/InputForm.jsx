import React, { useState, useEffect } from "react";
import "../styles/InputForm.css"

function InputForm({ onCalculate, onSystemChange }) {
  const [system, setSystem] = useState("2/3");
  const [odds, setOdds] = useState(["2.00", "2.00", "2.00"]);
  const [stake, setStake] = useState("100.00");
  const [resultsStatus, setResultsStatus] = useState([true, true, true]); 

  useEffect(() => {
    const total = parseInt(system.split("/")[1], 10); 
    setOdds(prev => {
      const newOdds = [...prev];
      if (newOdds.length < total) {
        return [...newOdds, ...Array(total - newOdds.length).fill("2.00")];
      } else {
        return newOdds.slice(0, total);
      }
    });

     setResultsStatus(prev => {
      const newStatus = [...prev];
      if (newStatus.length < total) {
        return [...newStatus, ...Array(total - newStatus.length).fill(true)];
      } else {
        return newStatus.slice(0, total);
      }
    });

  }, [system]);

 const handleStatusChange = (index, value) => {
    setResultsStatus(prev => {
      const newStatus = [...prev];
      newStatus[index] = value === "true"; 
      return newStatus;
    });
  };

  const handleOddsChange = (index, value) => {
    const newOdds = [...odds];
    newOdds[index] = value;
    setOdds(newOdds);
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  const oddsArray = odds.map(Number).filter(n => n > 0);
  if (oddsArray.length === 0 || !stake) return;

  onCalculate({
    odds: oddsArray,
    system,
    stake: Number(stake),
    resultsStatus
  });
};

  return (
    <form className="input-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>System</label>
        <select value={system} onChange={(e) => {
                setSystem(e.target.value);
                onSystemChange?.(); //
            }}>
          <option value="2/3">2 from 3</option>
          <option value="3/4">3 from 4</option>
          <option value="2/4">2 from 4</option>
          <option value="2/5">2 from 5</option>
        </select>
      </div>

      <div className="form-group">
        <label>Total Stake (USD)</label>
        <input
          step="0.01"
          type="number"
          value={stake}
          onChange={e => setStake(e.target.value)}
          placeholder="Enter total stake"
        />
      </div>
      <div className="form-group">
        <label>Odds</label>
        {odds.map((odd, index) => (
          <div key={index} className="odds-row">
            <input
              type="number"
              step="0.01"
              value={odd}
              onChange={e => handleOddsChange(index, e.target.value)}
              placeholder={`Odd ${index + 1}`}
            />
            <div className="radio-group">
            <label className={`radio-option ${resultsStatus[index] === true ? "selected-correct" : ""}`}>
                <input
                type="radio"
                name={`status-${index}`}
                value="true"
                checked={resultsStatus[index] === true}
                onChange={e => handleStatusChange(index, e.target.value)}
                />
            </label>
            <label className={`radio-option ${resultsStatus[index] === false ? "selected-incorrect" : ""}`}>
                <input
                type="radio"
                name={`status-${index}`}
                value="false"
                checked={resultsStatus[index] === false}
                onChange={e => handleStatusChange(index, e.target.value)}
                />
            </label>
            </div>
          </div>
        ))}
      </div>
      <button type="submit" className="compute-btn">
        Compute
      </button>
    </form>
  );
}

export default InputForm;
