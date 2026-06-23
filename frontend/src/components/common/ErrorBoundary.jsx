import React from 'react';
import { WarningOutlined, ReloadOutlined } from '@ant-design/icons';
import AppButton from './AppButton';

/**
 * ErrorBoundary Class Component
 * Catches unhandled runtime Javascript errors inside subtrees.
 * Displays a professional fallback screen with a reload trigger.
 */
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught a runtime crash:', error, errorInfo);
  }

  handleRefresh = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center select-none">
          <div className="h-16 w-16 bg-red-50 border border-red-200/60 rounded-full flex items-center justify-center text-2xl shadow-sm mb-6 animate-pulse-status">
            <WarningOutlined className="text-red-500" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-text-base m-0">
            Console Encountered a Problem
          </h1>
          <p className="text-sm text-text-muted mt-2 max-w-sm leading-relaxed font-medium">
            An unexpected error occurred during evaluations. Click below to
            refresh the console dashboard.
          </p>
          <AppButton
            variant="primary"
            size="sm"
            onClick={this.handleRefresh}
            className="mt-6 font-bold h-10 px-4 text-xs"
          >
            <ReloadOutlined className="mr-1.5 text-xs" /> Reload Feature Flag Management Console
          </AppButton>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
