"use client";

import React from "react";
import { AnimatePresence } from "framer-motion";
import { Layers, Repeat, Clock, Monitor, Settings2 } from "lucide-react";
import { ToolbarButton } from "./ui/ToolbarButton";
import { DropdownMenu } from "./ui/DropdownMenu";
import { ActionButtons } from "./ui/ActionButtons";
import { ModelDropdownContent } from "./dropdowns/ModelDropdown";
import { ModeDropdownContent } from "./dropdowns/ModeDropdown";
import { UnifiedSettingsDropdownContent } from "./dropdowns/UnifiedSettingsDropdown";
import { RatioDropdownContent } from "./dropdowns/RatioDropdown";
import { ResolutionDropdownContent } from "./dropdowns/ResolutionDropdown";

interface GeneratorToolbarProps {
  activeTab: "video" | "image";
  generationMode: "standard" | "reference";
  handleModeChange: (mode: "standard" | "reference") => void;
  openDropdown: string | null;
  setOpenDropdown: (id: string | null) => void;
  modeBtnRef: React.RefObject<HTMLButtonElement | null>;
  modelBtnRef: React.RefObject<HTMLButtonElement | null>;
  unifiedBtnRef: React.RefObject<HTMLButtonElement | null>;
  ratioBtnRef: React.RefObject<HTMLButtonElement | null>;
  resBtnRef: React.RefObject<HTMLButtonElement | null>;
  currentModel: any;
  models: any[];
  selectedModel: string;
  setSelectedModel: (id: string) => void;
  duration: number;
  setDuration: (d: number) => void;
  selectedRatio: string;
  setSelectedRatio: (r: string) => void;
  resolution: string;
  setResolution: (r: string) => void;
  activeResConfig: any;
  totalCredits: number;
  isLoading: boolean;
  onStartGeneration: (e: React.MouseEvent) => void;
  generateDisabled: boolean;
}

export const GeneratorToolbar: React.FC<GeneratorToolbarProps> = ({
  activeTab,
  generationMode,
  handleModeChange,
  openDropdown,
  setOpenDropdown,
  modeBtnRef,
  modelBtnRef,
  unifiedBtnRef,
  ratioBtnRef,
  resBtnRef,
  currentModel,
  models,
  selectedModel,
  setSelectedModel,
  duration,
  setDuration,
  selectedRatio,
  setSelectedRatio,
  resolution,
  setResolution,
  activeResConfig,
  totalCredits,
  isLoading,
  onStartGeneration,
  generateDisabled,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between pt-3 border-t border-white/5 gap-4">
      <div className="flex flex-wrap items-center gap-3">
        {/* 1. CHỌN MODE */}
        {activeTab === "video" && (
          <ToolbarButton
            buttonRef={modeBtnRef}
            icon={
              generationMode === "reference" ? (
                <Repeat size={14} />
              ) : (
                <Layers size={14} />
              )
            }
            text={
              generationMode === "reference"
                ? "Reference to Video"
                : "Text/Image to Video"
            }
            active={true}
            className="!bg-white/5 !border-white/10 hover:!bg-white/10 py-2 px-4 shadow-xl"
            hasDropdown
            onClick={() =>
              setOpenDropdown(openDropdown === "mode" ? null : "mode")
            }
          >
            <AnimatePresence>
              {openDropdown === "mode" && (
                <DropdownMenu
                  anchorRef={modeBtnRef}
                  onClose={() => setOpenDropdown(null)}
                  width="min-w-[240px]"
                >
                  <ModeDropdownContent
                    generationMode={generationMode}
                    handleModeChange={handleModeChange}
                    onClose={() => setOpenDropdown(null)}
                  />
                </DropdownMenu>
              )}
            </AnimatePresence>
          </ToolbarButton>
        )}

        {/* 2. CHỌN MODEL */}
        <ToolbarButton
          buttonRef={modelBtnRef}
          text={currentModel?.name || "Select Model"}
          className="!bg-white/5 !border-white/10 hover:!bg-white/10 py-2 px-4 shadow-xl"
          hasDropdown
          onClick={() =>
            setOpenDropdown(openDropdown === "model" ? null : "model")
          }
        >
          <AnimatePresence>
            {openDropdown === "model" && (
              <DropdownMenu
                anchorRef={modelBtnRef}
                onClose={() => setOpenDropdown(null)}
              >
                <ModelDropdownContent
                  models={models}
                  selectedModel={selectedModel}
                  setSelectedModel={setSelectedModel}
                  onClose={() => setOpenDropdown(null)}
                />
              </DropdownMenu>
            )}
          </AnimatePresence>
        </ToolbarButton>

        {/* 3. SETTINGS UNIFIED OR SEPARATE */}
        {activeTab === "video" ? (
          <div className="relative inline-block">
            <button
              ref={unifiedBtnRef}
              type="button"
              onClick={() =>
                setOpenDropdown(
                  openDropdown === "unified-settings"
                    ? null
                    : "unified-settings",
                )
              }
              className={`flex items-center cursor-pointer bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-all p-2 gap-4 group/sett ${
                openDropdown === "unified-settings" ? " !border-cyan-500/50" : ""
              }`}
            >
              <div className="flex items-center gap-3 px-2">
                <div className="flex items-center gap-1.5 text-xs text-gray-300 font-bold">
                  <Clock size={14} className="text-cyan-500" />
                  {duration}s
                </div>
                <div className="w-[1px] h-4 bg-white/10" />
                <div className="flex items-center gap-1.5 text-xs text-gray-300 font-bold">
                  <Monitor size={14} className="text-blue-500" />
                  {selectedRatio}
                </div>
                <div className="w-[1px] h-4 bg-white/10" />
                <div className="flex items-center gap-1.5 text-xs text-gray-300 font-bold">
                  <Settings2 size={14} className="text-pink-500" />
                  {resolution}
                </div>
              </div>
              <Monitor
                size={14}
                className={`text-gray-500 transition-transform duration-300 ${
                  openDropdown === "unified-settings" ? "rotate-180 text-white" : ""
                }`}
              />
            </button>
            <AnimatePresence>
              {openDropdown === "unified-settings" && (
                <DropdownMenu
                  anchorRef={unifiedBtnRef}
                  onClose={() => setOpenDropdown(null)}
                  width="w-[300px]"
                >
                  <UnifiedSettingsDropdownContent
                    duration={duration}
                    setDuration={setDuration}
                    selectedRatio={selectedRatio}
                    setSelectedRatio={setSelectedRatio}
                    resolution={resolution}
                    setResolution={setResolution}
                    currentModel={currentModel}
                    activeResConfig={activeResConfig}
                  />
                </DropdownMenu>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <ToolbarButton
              buttonRef={ratioBtnRef}
              icon={<Monitor size={14} />}
              text={selectedRatio}
              className="!bg-white/5 !border-white/10 py-2 px-4 shadow-xl"
              hasDropdown
              onClick={() =>
                setOpenDropdown(openDropdown === "ratio" ? null : "ratio")
              }
            >
              <AnimatePresence>
                {openDropdown === "ratio" && (
                  <DropdownMenu
                    anchorRef={ratioBtnRef}
                    onClose={() => setOpenDropdown(null)}
                  >
                    <RatioDropdownContent
                      selectedRatio={selectedRatio}
                      setSelectedRatio={setSelectedRatio}
                      onClose={() => setOpenDropdown(null)}
                    />
                  </DropdownMenu>
                )}
              </AnimatePresence>
            </ToolbarButton>
            {activeResConfig && (
              <ToolbarButton
                buttonRef={resBtnRef}
                icon={<Settings2 size={14} />}
                text={resolution}
                className="!bg-white/5 !border-white/10 py-2 px-4 shadow-xl"
                hasDropdown
                onClick={() =>
                  setOpenDropdown(openDropdown === "res" ? null : "res")
                }
              >
                <AnimatePresence>
                  {openDropdown === "res" && (
                    <DropdownMenu
                      anchorRef={resBtnRef}
                      onClose={() => setOpenDropdown(null)}
                    >
                      <ResolutionDropdownContent
                        resolution={resolution}
                        setResolution={setResolution}
                        activeResConfig={activeResConfig}
                        onClose={() => setOpenDropdown(null)}
                      />
                    </DropdownMenu>
                  )}
                </AnimatePresence>
              </ToolbarButton>
            )}
          </div>
        )}
      </div>

      {/* GENERATE BUTTON */}
      <ActionButtons
        totalCredits={totalCredits}
        isLoading={isLoading}
        onStartGeneration={onStartGeneration}
        disabled={generateDisabled}
      />
    </div>
  );
};
