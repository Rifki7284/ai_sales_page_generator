import { Sparkles, Loader2 } from "lucide-react";

interface SubmitPanelProps {
  isLoading: boolean;
  error: string;
  success: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export function SubmitPanel({ isLoading, error, success, onSubmit }: SubmitPanelProps) {
  return (
    <div className="submit-panel">
      <div className="submit-panel-inner">
        {error && (
          <div className="alert alert--error">
            <span className="alert-dot" />
            {error}
          </div>
        )}
        {success && (
          <div className="alert alert--success">
            <span className="alert-dot" />
            Sales page generated! Redirecting…
          </div>
        )}

        <div className="submit-row">
          <p className="submit-hint">
            Fill all required fields and click generate
          </p>
          <button
            type="submit"
            className="generate-btn"
            disabled={isLoading}
            onClick={onSubmit}
          >
            {isLoading ? (
              <>
                <Loader2 size={16} className="spin" />
                Generating…
              </>
            ) : (
              <>
                <Sparkles size={16} />
                Generate Sales Page
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
