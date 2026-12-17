import React from "react";

interface SuggestionTagProps {
  text: string;
  onClick: () => void;
}

export const SuggestionTag: React.FC<SuggestionTagProps> = ({
  text,
  onClick,
}) => (
  <button
    type="button"
    onClick={onClick}
    className="px-4 py-2 rounded-full bg-[#1e1e24] cursor-pointer border border-white/15 text-gray-400 text-xs hover:bg-[#2a2a30] hover:text-white transition-colors whitespace-nowrap"
  >
    {text}
  </button>
);
