"use client";
interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const ErrorBoundaryPage = ({ error, reset }: ErrorProps) => {
  const handleReload = () => {
    if (typeof reset === "function") {
      reset();
      return;
    }
    window.location.reload();
  };

  return (
    <section
      aria-labelledby="error-page-title"
      className="min-h-[70vh] w-full flex flex-col items-center justify-center gap-4 px-6 text-center"
    >
      <h1
        id="error-page-title"
        className="text-2xl sm:text-3xl font-bold text-white"
      >
        Something went wrong
      </h1>
      <p className="text-secondary text-sm sm:text-base max-w-md leading-relaxed">
        An unexpected error occurred while loading this view. Please try again.
      </p>

      <button
        type="button"
        onClick={handleReload}
        className="mt-2 px-6 py-2.5 rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 text-sm font-semibold text-white hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 transition"
      >
        Reload Page
      </button>
    </section>
  );
};

export default ErrorBoundaryPage;
