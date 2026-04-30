"use client";

import { TEMPLATES } from "@/lib/templates";
import { TemplateType } from "@/lib";
import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

const TemplatePicker = ({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (val: string) => void;
}) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
      {Object.entries(TEMPLATES).map(([key, template]) => (
        <button
          key={key}
          type="button"
          onClick={() => onSelect(key)}
          className={cn(
            "relative p-4 rounded-2xl border-2 transition-all text-left",
            selected === key
              ? "border-indigo-600 bg-white shadow-lg ring-4 ring-indigo-50"
              : "border-slate-100 bg-white hover:border-slate-200",
          )}
        >
          {selected === key && (
            <CheckCircle2 className="absolute top-2 right-2 h-4 w-4 text-indigo-600" />
          )}
          <div
            className={cn(
              "w-8 h-8 rounded-lg mb-3 flex items-center justify-center font-bold text-xs",
              selected === key
                ? "bg-indigo-100 text-indigo-600"
                : "bg-slate-100 text-slate-500",
            )}
          >
            {template.name.charAt(0)}
          </div>
          <p className="font-bold text-xs text-slate-900">{template.name}</p>
        </button>
      ))}
    </div>
  );
};
export default TemplatePicker;
