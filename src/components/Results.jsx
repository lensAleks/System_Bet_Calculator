import React from "react";
import "../styles/Results.css";

function Results({ results, odds }) {
  if (!results || results.length === 0) return null;

  return (
   <div className="results-container">
      <table className="results-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Combinations</th>
            <th>Odds</th>
            <th>Winnings</th>
          </tr>
        </thead>
        <tbody>
          {results.map((res, index) => {
            const combOdds = res.combIndices.map(idx => odds[idx]);
            return (
              <tr key={index}>
                <td>{index + 1}</td>
                <td className="results-comb">
                  {combOdds.map((odd, i) => (
                    <span key={i} className={res.combWins[i] ? "win" : "lose"}>
                      {res.combWins[i] ? "✅" : "❌"} {odd.toFixed(2)}
                    </span>
                  ))}
                </td>
                <td>{combOdds.reduce((a, b) => a * b, 1).toFixed(2)}</td>
                <td className={res.isWin ? "win" : "lose"}>
                  {res.isWin ? res.payout.toFixed(2) : "0.00"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>

  );
}

export default Results;
