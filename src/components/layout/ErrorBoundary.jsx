import { Component } from "react";

/**
 * Catches render errors anywhere below it, so a crash shows a message with a
 * reload button instead of leaving the whole app as a blank (black) screen.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error("App crashed:", error, info?.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div style={{ padding: 32, maxWidth: 640, margin: "40px auto", color: "#e4e4e7", fontFamily: "system-ui, sans-serif" }}>
        <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Algo salió mal / Something went wrong</h2>
        <p style={{ color: "#a1a1aa", marginBottom: 16 }}>{String(this.state.error?.message || this.state.error)}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          style={{ padding: "8px 14px", borderRadius: 8, background: "#4f46e5", color: "white", border: 0, cursor: "pointer" }}
        >
          Recargar / Reload
        </button>
      </div>
    );
  }
}
