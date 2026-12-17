import { Component } from "react";
export var ErrorBoundary = class extends Component {
  state = {
    failed: false,
  };
  static getDerivedStateFromError() {
    return {
      failed: true,
    };
  }
  componentDidCatch(e) {
    console.error("The 3D view failed; showing the text version instead.", e);
    this.props.onError(e);
  }
  render() {
    if (this.state.failed) {
      return null;
    } else {
      return this.props.children;
    }
  }
};
