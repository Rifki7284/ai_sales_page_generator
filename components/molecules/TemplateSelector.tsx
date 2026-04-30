import { TemplateType } from "@/lib";
import { TEMPLATES } from "@/lib/templates";
import { Check } from "lucide-react";

interface TemplateSelectorProps {
  selected: TemplateType;
  onChange: (template: TemplateType) => void;
  disabled?: boolean;
}

const templateColors: Record<string, string> = {
  modern: "#6366f1",
  minimal: "#0f172a",
  bold: "#ef4444",
  elegant: "#a16207",
  playful: "#ec4899",
};

export function TemplateSelector({ selected, onChange, disabled }: TemplateSelectorProps) {
  return (
    <div className="section-card">
      <div className="section-header">
        <span className="step-badge">01</span>
        <div>
          <h2 className="section-title">Choose Template</h2>
          <p className="section-desc">Pick the visual style for your sales page</p>
        </div>
      </div>

      <div className="template-grid">
        {Object.entries(TEMPLATES).map(([key, template]) => {
          const isSelected = selected === key;
          const color = templateColors[key] || "#6366f1";
          return (
            <button
              key={key}
              onClick={() => !disabled && onChange(key as TemplateType)}
              disabled={disabled}
              className={`template-card ${isSelected ? "template-card--selected" : ""}`}
              style={{ "--accent": color } as React.CSSProperties}
            >
              {/* Preview strip */}
              <div className="template-preview" style={{ background: color }}>
                <div className="preview-lines">
                  <div className="preview-line preview-line--wide" />
                  <div className="preview-line preview-line--med" />
                  <div className="preview-line preview-line--short" />
                </div>
              </div>
              <div className="template-info">
                <span className="template-name">{template.name}</span>
                <span className="template-desc">{template.description}</span>
              </div>
              {isSelected && (
                <div className="template-check">
                  <Check size={10} />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
