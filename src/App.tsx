import { useState } from "react";
import Square from "./components/Square";
import { calculateWinner } from "./utils/calculateWinner";

function App() {
  const [squares, setSquares] = useState<(string | null)[]>(
    Array(9).fill(null),
  );
  const [xIsNext, setXIsNext] = useState(true);

  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every((square) => square !== null);

  function handleClick(i: number) {
    if (squares[i] || winner) return;

    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  function resetGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  let status: string;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isDraw) {
    status = "Draw!";
  } else {
    status = `Next player: ${xIsNext ? "X" : "O"}`;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center font-sans relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[30rem] h-[30rem] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <header className="mb-8 text-center z-10">
        <h1 className="text-5xl font-extrabold tracking-tight mb-3 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent drop-shadow-sm">
          Tic Tac Toe
        </h1>
        <div className="h-8 flex items-center justify-center">
          <span
            className={`text-lg font-medium px-4 py-1 rounded-full bg-white/5 border border-white/10 ${winner ? "text-green-400 shadow-[0_0_15px_rgba(74,222,128,0.2)]" : isDraw ? "text-yellow-400" : "text-slate-300"}`}
          >
            {status}
          </span>
        </div>
      </header>

      <main className="z-10">
        <div className="grid grid-cols-3 gap-3 p-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <Square
              key={i}
              value={squares[i]}
              onSquareClick={() => handleClick(i)}
            />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            onClick={resetGame}
            className="px-8 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-full text-sm font-semibold tracking-wide text-slate-300 hover:text-white transition-all duration-300 active:scale-95 shadow-lg flex items-center gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            Restart Game
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;
