import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            maxWidth: "500px",
            margin: "40px auto",
            padding: "40px 32px",
            backgroundColor: "var(--card-bg, #ffffff)",
            borderRadius: "var(--radius-lg, 16px)",
            border: "1px solid var(--error-border, #fca5a5)",
            boxShadow: "var(--shadow-lg, 0 10px 25px rgba(0,0,0,0.05))",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
          }}
          className="animate-fade-in"
        >
          <div
            style={{
              fontSize: "3rem",
              lineHeight: 1,
              animation: "float 3s ease-in-out infinite",
            }}
          >
            ⚠️
          </div>
          <h2
            style={{
              fontFamily: "var(--font-title, sans-serif)",
              fontSize: "1.5rem",
              fontWeight: 700,
              color: "var(--text-primary, #0f172a)",
              margin: 0,
            }}
          >
            Something went wrong!
          </h2>
          <p
            style={{
              fontSize: "0.95rem",
              color: "var(--text-secondary, #475569)",
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            An unexpected error occurred during the assessment process.
          </p>
          <div
            style={{
              width: "100%",
              padding: "12px 16px",
              backgroundColor: "var(--error-light, #fee2e2)",
              borderRadius: "var(--radius-sm, 8px)",
              border: "1px solid rgba(239, 68, 68, 0.1)",
              fontFamily: "monospace",
              fontSize: "0.85rem",
              color: "var(--error, #ef4444)",
              textAlign: "left",
              wordBreak: "break-all",
              maxHeight: "120px",
              overflowY: "auto",
            }}
          >
            {this.state.error?.message || "Unknown Runtime Error"}
          </div>
          <button
            onClick={this.handleReset}
            style={{
              marginTop: "12px",
              height: "46px",
              padding: "0 28px",
              backgroundColor: "var(--primary, #4f46e5)",
              color: "#ffffff",
              border: "none",
              borderRadius: "var(--radius-md, 12px)",
              fontFamily: "var(--font-body, sans-serif)",
              fontSize: "0.95rem",
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 4px 6px rgba(79, 70, 229, 0.1)",
              transition: "all 0.2s ease-in-out",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = "var(--primary-hover, #4338ca)";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = "var(--primary, #4f46e5)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
