import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface AppErrorBoundaryProps {
  children: ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  state: AppErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application render error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050505] px-4 py-10 text-white">
          <div className="mx-auto flex min-h-[80vh] max-w-2xl flex-col items-center justify-center rounded-[32px] border border-yellow-400/20 bg-white/[0.04] p-8 text-center shadow-[0_24px_70px_rgba(0,0,0,0.35)] backdrop-blur-xl">
            <img
              src="/images/taibah-logo-mark.png"
              alt="Qasr Tayiba"
              className="mb-6 h-16 w-16 object-contain"
            />
            <p className="text-sm uppercase tracking-[0.28em] text-yellow-300/80">
              Qasr Tayiba
            </p>
            <h1 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              حدث خطأ غير متوقع
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
              قمنا بإظهار هذه الصفحة بدل أن يبقى الموقع فارغًا. يمكنك الرجوع للرئيسية أو إعادة
              تحميل الصفحة والمحاولة مرة أخرى.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 px-6 py-3 font-semibold text-[#111111] transition hover:from-yellow-400 hover:to-yellow-500"
              >
                إعادة تحميل الصفحة
              </button>
              <Link
                to="/"
                className="rounded-full border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white transition hover:border-yellow-400/30 hover:bg-white/10"
              >
                الرجوع للرئيسية
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default AppErrorBoundary;
