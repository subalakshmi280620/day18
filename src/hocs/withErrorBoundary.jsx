import React from "react";

const withErrorBoundary = (WrappedComponent) => {
  return class ErrorBoundary extends React.Component {
    state = { hasError: false };

    static getDerivedStateFromError() {
      return { hasError: true };
    }

    render() {
      if (this.state.hasError) {
        return <h2>Error Occurred</h2>;
      }
      return <WrappedComponent {...this.props} />;
    }
  };
};

export default withErrorBoundary;
