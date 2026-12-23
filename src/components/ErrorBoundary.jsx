import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('[ErrorBoundary]', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="tw-m-4 tw-rounded-lg tw-border tw-border-red-200 tw-bg-red-50 tw-p-4 tw-text-red-900">
          <div className="tw-flex tw-items-center tw-justify-between tw-gap-4">
            <div>
              <strong className="tw-block">
                Something went wrong in {this.props.name || 'this view'}.
              </strong>
              <span className="tw-text-sm tw-text-red-700">
                {this.state.error?.message || 'Unexpected rendering error.'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, error: null })}
              className="tw-rounded tw-border tw-border-red-300 tw-bg-white tw-px-3 tw-py-1 tw-text-sm tw-font-medium"
            >
              Retry
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
