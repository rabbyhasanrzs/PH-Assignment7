
const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      {/* The Spinner Circle */}
      <div className="w-12 h-12 border-4 border-slate-200 border-t-[#1B4332] rounded-full animate-spin mb-4"></div>
      
      {/* Optional Loading Text */}
      <p className="text-slate-500 font-medium animate-pulse">
        Tending to your connections...
      </p>
    </div>
  );
};

export default Loader;