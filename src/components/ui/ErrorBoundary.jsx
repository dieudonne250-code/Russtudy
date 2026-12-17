import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('RusStudy error:', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="page">
          <div className="card empty">
            <h3>Something went wrong on this page</h3>
            <p>Your progress is saved. Try reloading the page.</p>
            <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>Reload</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
