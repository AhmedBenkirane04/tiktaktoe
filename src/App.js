import { useState } from 'react';
import logo from './logo.svg';
import './App.css';

function App() {
  const [tableau, setTableau] = useState(Array(9).fill(null));
  const [winner, setWinner] = useState(null);

  const wincombinaison = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  function checkWin(board) {
    for (let i = 0; i < wincombinaison.length; i++) {
      const [a, b, c] = wincombinaison[i];
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        setWinner(board[a]);
        return true;
      }
    }
    return false;
  }

  function handleClick(idx) {
    if (winner) return; // Partie terminée
    setTableau((prev) => {
      if (prev[idx]) return prev;
      const newTableau = [...prev];
      let xcount = prev.filter((val) => val === 'X').length;
      let ocount = prev.filter((val) => val === 'O').length;
      if (xcount === ocount) {
        newTableau[idx] = 'X';
      } else {
        newTableau[idx] = 'O';
      }
      checkWin(newTableau);
      return newTableau;
    });
  }

  return (
    <div className="App">
      <h1>Tic Tac Toe</h1>
      {winner && <h2>Le gagnant est {winner} !</h2>}
      <div className="tableau">
        {tableau.map((val, idx) => (
          <button
            key={idx}
            className="case"
            onClick={() => handleClick(idx)}
            disabled={!!winner || !!val}
          >
            {val}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
