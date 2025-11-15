import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex justify-center items-center p-8">
      <div className="w-16 h-16 border-4 border-yellow-500 border-dashed rounded-full animate-spin border-t-transparent shadow-[0_0_20px_#D4AF37]"></div>
    </div>
  );
};

export default LoadingSpinner;
