import  { useState, useEffect } from "react";

const INIT_HISTORY = [{ squares: Array(9).fill(null) }];

const INIT_STATE = {
  history: INIT_HISTORY,
  playerIsNext: true,
  stepNumber: 0,
  winner: null,
};

interface ButtonProps {
  onClick?: () => void;
  value: string; 
}
const Square = ({ onClick, value }: ButtonProps) => (
  <button
    className="w-16 h-16 relative z-30  flex items-center justify-center text-xl font-bold"
    onClick={onClick}
  >
   {value === "X" && <img height={200} width={200} src="/menu/chocolateDonut.png" alt="X" className="w-14 h-14 " />}
   {value === "O" && <img height={200} width={200} src="/menu/items/donut.png" alt="O" className="w-14 h-14 " />}
  </button>
);

const Board = ({ squares, onClick }) => (
  <div className="grid grid-cols-3 gap-2 relative">
    {squares.map((square, i) => (
      <Square key={i} value={square} onClick={() => onClick(i)} />
    ))}
    <img height={100} width={500} src="/homepage/tictactoe/vertical.png" alt="straw" className="w-3 h-[200px]  absolute z-30 top-0 left-[30%]" />
    <img height={100} width={500} src="/homepage/tictactoe/vertical.png" alt="straw" className="w-3 h-[200px]  absolute z-30 top-0 left-[63%]" />
    <img height={100} width={500} src="/homepage/tictactoe/hori.png" alt="straw" className="w-[280px] h-3  absolute z-30 top-[30%]" />
    <img height={100} width={500} src="/homepage/tictactoe/hori.png" alt="straw" className="w-[280px] h-3  absolute z-30 top-[63%]" />
  </div>
);

// const Board = ({ squares, onClick }) => {
//     return (
//       <div className="flex flex-col relative">
//         {/* Row 1 */}
//         <div className="flex items-center">
//           <Square value={squares[0]} onClick={() => onClick(0)} />
//           <Image height={100} width={100} src="/homepage/tictactoe/vertical.png" alt="straw" className="w-10 h-24  " />
//           <Square value={squares[1]} onClick={() => onClick(1)} />
//           <Image height={100} width={100} src="/homepage/tictactoe/vertical.png" alt="straw" className="w-10 h-24  " />
//           <Square value={squares[2]} onClick={() => onClick(2)} />
//         </div>
  
//         {/* Horizontal Straw Line */}
//         <div className="absolute top-[30%] left-0 z-10">
//           <Image height={100} width={500} src="/homepage/tictactoe/hori.png" alt="straw" className="w-[250px] h-28 bg-red-300" />
//         </div>
  
//         {/* Row 2 */}
//         <div className="flex items-center">
//           <Square  value={squares[3]} onClick={() => onClick(3)} />
//           <Image height={100} width={100} src="/homepage/tictactoe/vertical.png" alt="straw" className="w-10 h-24  " />
//           <Square  value={squares[4]} onClick={() => onClick(4)} />
//           <Image height={100} width={100} src="/homepage/tictactoe/vertical.png" alt="straw" className="w-10 h-24  " />
//           <Square  value={squares[5]} onClick={() => onClick(5)} />
//         </div>
  
//         {/* Horizontal Straw Line */}
//         <div className="flex justify-center">
//           <Image height={100} width={500} src="/homepage/tictactoe/hori.png" alt="straw" className="w-[250px] h-28 " />
//         </div>
  
//         {/* Row 3 */}
//         <div className="flex items-center">
//           <Square value={squares[6]} onClick={() => onClick(6)} />
//           <Image height={100} width={100} src="/homepage/tictactoe/vertical.png" alt="straw" className="w-10 h-24  " />
//           <Square value={squares[7]} onClick={() => onClick(7)} />
//           <Image height={100} width={1000} src="/homepage/tictactoe/vertical.png" alt="straw" className="w-10 h-24  " />
//           <Square value={squares[8]} onClick={() => onClick(8)} />
//         </div>
//       </div>
//     );
//   };
  
export default function Game(){
  const [state, setState] = useState(INIT_STATE);
  const { history, stepNumber, playerIsNext, winner } = state;
  const current = history[stepNumber];

  useEffect(() => {
    if (!playerIsNext && !winner) {
      const availableSquares = current.squares.map((val, idx) => (val === null ? idx : null)).filter(val => val !== null);
      if (availableSquares.length > 0) {
        const randomIndex = availableSquares[Math.floor(Math.random() * availableSquares.length)];
        setTimeout(() => handleClick(randomIndex), 1500);
      }
    }
  }, [playerIsNext, current.squares, winner]);

  const handleClick = (i) => {
    if (winner || current.squares[i]) return;
    const newHistory = history.slice(0, stepNumber + 1);
    const squares = [...current.squares];
    squares[i] = playerIsNext ? "X" : "O";

    setState({
      history: newHistory.concat([{ squares }]),
      stepNumber: newHistory.length,
      playerIsNext: !playerIsNext,
      winner: calculateWinner(squares),
    });
  };

  return (
    <div className="flex flex-col items-center mt-5">
      <Board squares={current.squares} onClick={playerIsNext ? handleClick : () => {}} />
      <div className="mt-4 text-lg font-semibold text-subtitle font-subtitle">
        {winner ? `Winner: ${winner}` : `Next Player: ${playerIsNext ? "You" : "Computer"}`}
      </div>
    </div>
  );
};

const calculateWinner = (squares) => {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
};

