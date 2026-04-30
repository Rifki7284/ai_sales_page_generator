import { Loader2 } from "lucide-react";

interface StatusBarProps {
  isLoading: boolean;
  error: string;
  success: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export function StatusBar({
  isLoading,
  error,
  success,
  onSubmit,
}: StatusBarProps) {
  return (
    <div className="status-bar">
      <div className="status-bar__left">
        {error && (
          <div className="alert alert--error">
            <span className="alert__dot" />
            {error}
          </div>
        )}
        {success && (
          <div className="alert alert--success">
            <span className="alert__dot" />
            Page generated — redirecting to preview…
          </div>
        )}
        {!error && !success && (
          <span className="status-bar__hint">
            Fill required fields to generate
          </span>
        )}
      </div>

      <button
        className={`generate-btn ${isLoading ? "generate-btn--loading" : ""}`}
        disabled={isLoading}
        onClick={onSubmit}
      >
        {isLoading ? (
          <>
            <Loader2 size={13} className="spin" />
            Generating…
          </>
        ) : (
          <>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="currentColor">
              <path d="M6.5 0L8 4.5H13L9 7 10.5 11.5 6.5 9 2.5 11.5 4 7 0 4.5H5Z" />
            </svg>
            Generate page
          </>
        )}
      </button>
    </div>
  );
}
