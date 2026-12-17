"use client";

import React from "react";
import { Check } from "lucide-react";

interface Model {
  id: string;
  name: string;
}

interface ModelDropdownProps {
  models: Model[];
  selectedModel: string;
  setSelectedModel: (id: string) => void;
  onClose: () => void;
}

export const ModelDropdownContent: React.FC<ModelDropdownProps> = ({
  models,
  selectedModel,
  setSelectedModel,
  onClose,
}) => {
  return (
    <div className="flex flex-col gap-1">
      {models.map((m) => (
        <button
          key={m.id}
          type="button"
          onClick={() => {
            setSelectedModel(m.id);
            onClose();
          }}
          className={`w-full cursor-pointer text-left px-4 py-2.5 rounded-lg transition-colors flex items-center justify-between ${
            selectedModel === m.id
              ? "bg-cyan-600/20 text-cyan-400"
              : "text-gray-400 hover:bg-white/10 hover:text-white"
          }`}
        >
          <span className="text-xs font-bold">{m.name}</span>
          {selectedModel === m.id && (
            <Check size={14} className="text-cyan-500" />
          )}
        </button>
      ))}
    </div>
  );
};
