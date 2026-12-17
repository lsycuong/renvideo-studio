"use client";

import { useFormStore } from "@/stores/formStore";
import Form from "../generate/form";
import HistoryGenVideo from "../generate/historyGenerate";

export default function StudioGrid() {
  const activeTab = useFormStore((state) => state.activeTab);

  return (
    <div className="flex-1 flex flex-col lg:grid lg:grid-cols-3 2xl:grid-cols-7 gap-6">
      <div
        className={`lg:col-span-1 mb-5 lg:mb-0 2xl:col-span-2 ${
          activeTab === "create" ? "block" : "hidden lg:block"
        }`}
      >
        <Form />
      </div>

      <div
        className={`lg:col-span-2 mb-5 lg:mb-0 2xl:col-span-5 ${
          activeTab === "history" ? "block" : "hidden lg:block"
        } h-[calc(100vh-95px)] lg:h-[calc(100vh-95px)]`}
      >
        <HistoryGenVideo />
      </div>
    </div>
  );
}
