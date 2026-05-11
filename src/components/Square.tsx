function Square({ value, onSquareClick }: { value: string | null; onSquareClick: () => void }) {
  const colorClass = value === "X" 
    ? "text-blue-400 drop-shadow-[0_0_12px_rgba(96,165,250,0.6)]" 
    : value === "O" 
      ? "text-purple-400 drop-shadow-[0_0_12px_rgba(192,132,252,0.6)]" 
      : "";

  return (
    <button
      className="w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl font-bold text-6xl sm:text-7xl transition-all duration-300 active:scale-95 shadow-inner overflow-hidden focus:outline-none focus:ring-2 focus:ring-white/20"
      onClick={onSquareClick}
      aria-label={value ? value : "empty square"}
    >
      <span 
        className={`${colorClass} transition-all duration-300 transform ${
          value ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
        }`}
      >
        {value}
      </span>
    </button>
  );
}

export default Square;
