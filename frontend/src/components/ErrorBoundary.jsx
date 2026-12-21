import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.warn("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div style={{ padding: '24px', background: 'var(--paper-wash)', border: '2px solid var(--ink)', color: 'var(--ink-2)', fontFamily: 'var(--font-type)', margin: '16px 0', borderRadius: '4px', boxShadow: '3px 3px 0 rgba(36,29,23,0.6)' }}>
          <div style={{ color: 'var(--vermillion)', fontWeight: 'bold' }}>PRINT RECOVERY MODULE</div>
          <div style={{ fontSize: '0.8rem', marginTop: '6px' }}>Panel safely isolated. Book still open.</div>
        </div>
      );
    }
    return this.props.children;
  }
}
