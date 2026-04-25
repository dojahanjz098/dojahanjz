import { useState, useEffect } from 'react';

const LoadingSpinner = ({ minDuration = 1200, children }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), minDuration);
    return () => clearTimeout(timer);
  }, [minDuration]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 md:h-12 md:w-12 animate-spin rounded-full border-2 border-gray-200 border-t-black" />
          <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-gray-400">Loading</p>
        </div>
      </div>
    );
  }

  return children;
};

export default LoadingSpinner;

